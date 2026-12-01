import test from 'node:test';
import assert from 'node:assert/strict';
import { PIN_REFERENCE_ITEMS, getPinReference } from '../pin-reference.js';

test('provides five distinct reference profiles', () => {
  assert.equal(PIN_REFERENCE_ITEMS.length, 5);
  assert.equal(new Set(PIN_REFERENCE_ITEMS.map(profile => profile.id)).size, 5);
});

test('each profile has a title, explanation, rows and cautions', () => {
  for (const profile of PIN_REFERENCE_ITEMS) {
    assert.ok(profile.title.trim());
    assert.ok(profile.subtitle.trim());
    assert.ok(profile.rows.length > 0);
    assert.ok(profile.notes.length > 0);
    for (const row of profile.rows) {
      assert.ok(row.label.trim());
      assert.ok(row.detail.trim());
    }
  }
});

test('UNO overview identifies digital, PWM, analog and power groups', () => {
  const profile = getPinReference('uno');
  assert.match(profile.rows[0].detail, /D0–D13/);
  assert.match(profile.rows[1].detail, /D3, D5, D6, D9, D10 and D11/);
  assert.match(profile.rows[2].detail, /A0–A5/);
  assert.match(profile.rows[3].detail, /5V, 3.3V, GND and Vin/);
});

test('HC-SR04 reference has a complete four-label example mapping', () => {
  const profile = getPinReference('ultrasonic');
  assert.deepEqual(profile.rows.map(row => row.label), ['VCC', 'GND', 'TRIG', 'ECHO']);
  assert.ok(profile.notes.some(note => /5 V-tolerant UNO/.test(note)));
});

test('servo reference explicitly cautions about supply limits and shared ground', () => {
  const profile = getPinReference('servo');
  assert.ok(profile.rows.some(row => /shared ground/.test(row.detail)));
  assert.ok(profile.notes.some(note => /current/.test(note)));
});

test('LED reference describes a series resistor and the built-in D13 LED', () => {
  const profile = getPinReference('led');
  assert.ok(profile.rows.some(row => /series current-limiting resistor/.test(row.detail)));
  assert.ok(profile.notes.some(note => /built-in LED on D13/.test(note)));
});

test('breadboard reference warns about split rails and unmodelled continuity', () => {
  const profile = getPinReference('breadboard');
  assert.ok(profile.rows.some(row => /split/.test(row.detail)));
  assert.ok(profile.notes.some(note => /does not model internal connections/.test(note)));
});

test('unknown reference IDs return null', () => {
  assert.equal(getPinReference('unknown'), null);
  assert.equal(getPinReference(''), null);
});
