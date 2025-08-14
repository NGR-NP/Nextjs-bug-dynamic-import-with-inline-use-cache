export function wait(s: number = 5) {
  return new Promise((resolve) => setTimeout(resolve, s * 1000));
}
