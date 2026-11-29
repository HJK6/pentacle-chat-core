import assert from 'node:assert/strict';
import test from 'node:test';
import type { PentacleSessionSummary, PentacleStreamEventsFrame } from '../src';

// Optional additive wire fields; older daemons omit both.

test('a session summary may name the durable event its preview came from', () => {
  const withSource: Pick<PentacleSessionSummary, 'last_text' | 'summary_source_event'> = {
    last_text: 'Preview', summary_source_event: { daemon_seq: 42 },
  };
  const older: Pick<PentacleSessionSummary, 'last_text' | 'summary_source_event'> = { last_text: 'Preview' };
  assert.equal(withSource.summary_source_event?.daemon_seq, 42);
  assert.equal(older.summary_source_event, undefined);
});

test('a history frame may carry the session generation it was read from', () => {
  const labelled: PentacleStreamEventsFrame = {
    type: 'request_stream_events.ok', stream_id: 'fixture:chat', events: [], complete: true,
    request_id: 'history-1', session_generation: 'generation-1',
  };
  const older: PentacleStreamEventsFrame = {
    type: 'request_stream_events.chunk', stream_id: 'fixture:chat', events: [], complete: false,
  };
  assert.equal(labelled.session_generation, 'generation-1');
  assert.equal(older.session_generation, undefined);
});
