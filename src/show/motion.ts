// Only apply the time tracks inside an active animation. The presentation
// attributes on each drawing remain the still image for reduced motion.
type Pose = [percent: number, x: number, y: number, angle?: number, sx?: number, sy?: number];
export function motion(name: string, keys: Pose[], ease = "linear") {
  const frames = keys
    .map(
      ([t, x, y, r = 0, s = 1, h = s]) =>
        t + "%{transform:translate(" + x + "px," + y + "px) rotate(" + r + "deg) scale(" + s + "," + h + ")}",
    )
    .join("");
  return (
    "." + name + "{animation:" + name + " 8s " + ease + " infinite}@keyframes " + name + "{" + frames + "}"
  );
}
export function windowed(name: string, a: number, b: number, fade = 2) {
  return (
    "." +
    name +
    "{animation:" +
    name +
    " 8s linear infinite}@keyframes " +
    name +
    "{0%," +
    a +
    "%," +
    b +
    "%,100%{opacity:0}" +
    (a + fade) +
    "%," +
    (b - fade) +
    "%{opacity:1}}"
  );
}
