import { StatsView } from "../components/SetView";

export function CPU() {
  return <StatsView type="cpu" />;
}

export function GPU() {
  return <StatsView type="gpu" />;
}

export function Memory() {
  return <StatsView type="memory" />;
}
