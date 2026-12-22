import { describe, it, expect } from 'vitest';
import { addSuppresions, removeSuppression } from './suppressions';
import { emptyState } from '../../tests/fixtures';

const data = { fingerprint: 'abc', ruleId: 'R2', comment: 'флешбэк' };

describe('addSuppression', () => {
  it('добавляет запись', () => {
    const next = addSuppresions(emptyState(), data);
    expect(next.suppressions).toHaveLength(1);
    expect(next.suppressions[0].comment).toBe('флешбэк');
  });

  it('пустой комментарий не добавляет', () => {
    const state = emptyState();
    expect(addSuppresions(state, { ...data, comment: '   ' })).toBe(state);
  });

  it('повтор не добавляет', () => {
    const once = addSuppresions(emptyState(), data);
    expect(addSuppresions(once, data)).toBe(once);
  });

  it('не меняет исходное состояние', () => {
    const state = emptyState();
    addSuppresions(state, data);
    expect(state.suppressions).toHaveLength(0);
  });
});

describe('removeSuppression', () => {
  it('удаляет только нужную запись', () => {
    const a = addSuppresions(emptyState(), data);
    const b = addSuppresions(a, { ...data, fingerprint: 'xyz' });
    const next = removeSuppression(b, b.suppressions[0].id);
    expect(next.suppressions).toHaveLength(1);
    expect(next.suppressions[0].fingerprint).toBe('xyz');
  });

  it('несуществующий id ничего не меняет', () => {
    const state = addSuppresions(emptyState(), data);
    expect(removeSuppression(state, 'нет')).toBe(state);
  });
});