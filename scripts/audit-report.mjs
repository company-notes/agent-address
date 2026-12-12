// Temporary diagnostic branch only. Do not merge. Keep the existing audit gate.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

class AuditResolutionDiagnostic {
  static run() {
    const npm = process.env.npm_execpath;
    const run = (args) => spawnSync(process.execPath, [npm, ...args], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    const before = readFileSync('package-lock.json', 'utf8');
    const manifest = readFileSync('package.json', 'utf8');
    const audit = run(['audit', '--json']);
    const report = JSON.parse(audit.stdout);
    console.log('AUDIT35_BEFORE ' + JSON.stringify({ vulnerabilities: report.vulnerabilities, metadata: report.metadata, error: report.error }));
    if (report.error || !report.metadata?.vulnerabilities) {
      throw new Error('Invalid audit report');
    }
    const fix = run(['audit', 'fix', '--package-lock-only', '--ignore-scripts', '--json']);
    console.log('AUDIT35_FIX ' + fix.status + ' ' + fix.stdout.slice(-24000));
    if (fix.stderr) {
      console.log('AUDIT35_STDERR ' + fix.stderr.slice(-4000));
    }
    const after = readFileSync('package-lock.json', 'utf8');
    const updatedManifest = readFileSync('package.json', 'utf8');
    const verified = run(['audit', '--package-lock-only', '--json']);
    const result = JSON.parse(verified.stdout);
    console.log('AUDIT35_AFTER ' + JSON.stringify({ vulnerabilities: result.vulnerabilities, metadata: result.metadata, error: result.error }));
    const old = JSON.parse(before), next = JSON.parse(after);
    const changed = Object.fromEntries(Object.entries(next.packages).filter(([key,value]) => JSON.stringify(old.packages[key]) !== JSON.stringify(value)));
    const removed = Object.keys(old.packages).filter(key => !(key in next.packages));
    const delta = { changed, removed, order: Object.keys(next.packages), root: Object.fromEntries(Object.entries(next).filter(([key]) => key !== 'packages')), manifest: updatedManifest === manifest ? null : updatedManifest, sha256: createHash('sha256').update(after).digest('hex') };
    const encoded = Buffer.from(JSON.stringify(delta)).toString('base64');
    const parts = encoded.match(/.{1,3000}/g) || [];
    console.log('AUDIT35_DELTA_COUNT ' + parts.length);
    for (let i = 0; i < parts.length; i++) {
      console.log('AUDIT35_DELTA ' + i + ' ' + parts[i]);
    }
    writeFileSync('package-lock.json', before);
    writeFileSync('package.json', manifest);
  }
}

import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

class AuditReporter {
  static MAX_BUFFER = 32 * 1024 * 1024;

  static npmInvocation(nodeExecutable = process.execPath, npmCLIPath = process.env.npm_execpath) {
    if (!npmCLIPath || !npmCLIPath.trim()) {
      throw new Error('npm CLI entrypoint is unavailable. Run the audit through npm run audit:check.');
    }

    return {
      executable: nodeExecutable,
      arguments: [npmCLIPath, 'audit', '--json'],
    };
  }

  static readReport() {
    const invocation = this.npmInvocation();
    const result = spawnSync(invocation.executable, invocation.arguments, {
      encoding: 'utf8',
      maxBuffer: this.MAX_BUFFER,
    });

    if (result.error) {
      throw result.error;
    }

    try {
      return JSON.parse(result.stdout);
    } catch (error) {
      console.error('npm audit did not return valid JSON:', error);
      console.error((result.stderr || result.stdout).slice(0, 1200));

      throw error;
    }
  }

  static remediation(vulnerability) {
    const fix = vulnerability.fixAvailable;
    if (fix === false) {
      return 'No fix';
    }

    if (typeof fix === 'object') {
      return 'Requires ' + fix.name + '@' + fix.version + (fix.isSemVerMajor ? ' (major)' : '');
    }

    return 'Fix available';
  }

  static printReport(report) {
    if (report.error || !report.metadata?.vulnerabilities) {
      throw new Error('npm audit failed: ' +
        (report.error?.summary || report.error?.code || 'Invalid response'));
    }

    const counts = report.metadata.vulnerabilities;
    console.log('npm audit total: ' + counts.total +
      ' (critical ' + counts.critical +
      ', high ' + counts.high +
      ', moderate ' + counts.moderate +
      ', low ' + counts.low + ')');

    const entries = Object.entries(report.vulnerabilities || {})
      .sort(([left], [right]) => left.localeCompare(right));

    for (const [name, vulnerability] of entries) {
      console.log(
        vulnerability.severity.padEnd(8) + ' ' +
        name.padEnd(36) + ' ' +
        (vulnerability.isDirect ? 'direct' : 'transitive').padEnd(10) + ' ' +
        this.remediation(vulnerability),
      );
    }

    return counts;
  }

  static run(enforce) {
    const counts = this.printReport(this.readReport());
    if (enforce && (counts.high > 0 || counts.critical > 0)) {
      console.error('High/critical vulnerabilities remain. Resolve or explicitly review them.');
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.includes('--enforce')) {
      AuditResolutionDiagnostic.run();
    }
    AuditReporter.run(process.argv.includes('--enforce'));
  } catch (error) {
    console.error('Unable to complete npm audit:', error);
    process.exitCode = 2;
  }
}

export { AuditReporter };
