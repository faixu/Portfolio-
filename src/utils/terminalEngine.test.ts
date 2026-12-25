import test from 'node:test';
import assert from 'node:assert/strict';
import {
  autocompleteCommand,
  executeTerminalCommand,
  filterLabProjects,
  resetLineCounterForTest,
} from './terminalEngine';
import { LAB_PROJECTS, PROFILE } from '../data/portfolioData';

test('help lists all required recruiter commands', () => {
  resetLineCounterForTest();
  const result = executeTerminalCommand('help');
  const joined = result.lines.map((line) => line.text).join('\n');
  for (const cmd of ['skills', 'certs', 'contact', 'linkedin', 'resume', 'clear', 'sudo hire']) {
    assert.match(joined, new RegExp(cmd));
  }
});

test('whoami returns Faisal Hassan Dar role line', () => {
  const result = executeTerminalCommand('  WHOAMI  ');
  assert.equal(result.lines[1]?.text, PROFILE.roleLine);
});

test('linkedin returns clickable profile URL', () => {
  const result = executeTerminalCommand('linkedin');
  const linkLine = result.lines.find((line) => line.kind === 'link');
  assert.ok(linkLine);
  assert.equal(linkLine.href, 'https://www.linkedin.com/in/faisal-hassan-501910176');
  assert.equal(linkLine.external, true);
});

test('resume triggers download payload and provides fallback download link', () => {
  const result = executeTerminalCommand('resume');
  assert.deepEqual(result.triggerDownload, {
    url: './resume.pdf',
    filename: 'Faisal_Hassan_SOC_Resume.pdf',
  });
  const linkLine = result.lines.find((line) => line.kind === 'link');
  assert.equal(linkLine?.download, 'Faisal_Hassan_SOC_Resume.pdf');
});

test('clear signals terminal clear without adding lines', () => {
  const result = executeTerminalCommand('clear');
  assert.equal(result.clear, true);
  assert.equal(result.lines.length, 0);
});

test('sudo hire handles extra whitespace and grants privilege message', () => {
  const result = executeTerminalCommand('sudo   hire');
  assert.ok(result.lines.some((line) => line.text.includes('Authorization granted')));
  assert.ok(result.lines.some((line) => line.href === PROFILE.linkedinUrl));
});

test('unknown command returns bash error hint', () => {
  const result = executeTerminalCommand('rm -rf /');
  assert.equal(result.lines[1]?.kind, 'error');
  assert.match(result.lines[1]?.text ?? '', /command not found/i);
});

test('empty input produces no output', () => {
  const result = executeTerminalCommand('   ');
  assert.equal(result.lines.length, 0);
  assert.equal(result.clear, undefined);
});

test('autocompleteCommand finds matching commands case-insensitively', () => {
  assert.equal(autocompleteCommand('li'), 'linkedin');
  assert.equal(autocompleteCommand('SUDO'), 'sudo hire');
  assert.equal(autocompleteCommand('zzz'), null);
});

test('filterLabProjects filters accurately by category', () => {
  assert.equal(filterLabProjects(LAB_PROJECTS, 'All').length, 4);
  assert.equal(filterLabProjects(LAB_PROJECTS, 'SIEM / Splunk').length, 1);
  assert.equal(filterLabProjects(LAB_PROJECTS, 'Python / Automation').length, 1);
  assert.equal(filterLabProjects(LAB_PROJECTS, 'Network / IDS').length, 2);
});
