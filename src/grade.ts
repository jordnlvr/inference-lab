import type { Grade, Task } from './contracts.js';

export function grade(taskId: Task['id'], text: string): Grade {
  let result: unknown;
  try {
    result = JSON.parse(text);
  } catch {
    return { passed: false, message: 'Output is not valid JSON.' };
  }

  if (taskId === 'ordering') {
    const expected = [{ id: 'A', priority: 2 }, { id: 'B', priority: 1 }, { id: 'C', priority: 2 }]
      .sort((first, second) => second.priority - first.priority).map(({ id }) => id);
    const passed = Array.isArray(result) && result.length === expected.length &&
      expected.every((id, index) => result[index] === id);
    return { passed, message: passed ? 'Stable descending order passed.' : 'Expected IDs in stable descending order.' };
  }

  if (!result || typeof result !== 'object' || Array.isArray(result) ||
    Object.keys(result).length !== 2 || !('op' in result) || !('threshold' in result) ||
    typeof result.threshold !== 'number' || !Number.isFinite(result.threshold)) {
    return { passed: false, message: 'Expected a JSON rule with op and numeric threshold.' };
  }
  const { op, threshold } = result;
  const operations = new Map<unknown, (age: number) => boolean>([
    ['gt', age => age > threshold],
    ['gte', age => age >= threshold],
    ['lt', age => age < threshold],
    ['lte', age => age <= threshold],
  ]);
  const compare = operations.get(op);
  const passed = compare !== undefined && [17, 18, 19].every(age => compare(age) === (age >= 18));
  return { passed, message: passed ? 'Boundary checks at 17, 18, and 19 passed.' : 'Rule failed the boundary checks at 17, 18, and 19.' };
}
