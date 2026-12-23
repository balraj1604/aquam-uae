export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h15m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.2" /></svg>;
}
export function CloseIcon() { return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.2" /></svg>; }
export function Droplet() { return <svg width="26" height="34" viewBox="0 0 26 34" fill="none" aria-hidden="true"><path d="M13 2C10 9 2 17 2 23a11 11 0 0 0 22 0c0-6-8-14-11-21Z" stroke="currentColor" strokeWidth="1"/><path d="M6 23c0 4 3 7 7 7" stroke="currentColor" strokeWidth="1"/></svg>; }
