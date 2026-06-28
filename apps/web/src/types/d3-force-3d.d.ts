declare module "d3-force-3d" {
  export interface SimulationNodeDatum {
    index?: number;
    x?: number;
    y?: number;
    z?: number;
    vx?: number;
    vy?: number;
    vz?: number;
    fx?: number | null;
    fy?: number | null;
    fz?: number | null;
  }

  export interface SimulationLinkDatum<NodeDatum extends SimulationNodeDatum> {
    source: number | string | NodeDatum;
    target: number | string | NodeDatum;
    index?: number;
  }

  export interface Simulation<NodeDatum extends SimulationNodeDatum> {
    nodes(): NodeDatum[];
    nodes(nodes: NodeDatum[]): this;
    alpha(): number;
    alpha(alpha: number): this;
    alphaMin(): number;
    alphaMin(alphaMin: number): this;
    alphaDecay(): number;
    alphaDecay(alphaDecay: number): this;
    alphaTarget(): number;
    alphaTarget(alphaTarget: number): this;
    velocityDecay(): number;
    velocityDecay(velocityDecay: number): this;
    force(name: string): Force<NodeDatum, SimulationLinkDatum<NodeDatum>> | undefined;
    force(name: string, force: Force<NodeDatum, SimulationLinkDatum<NodeDatum>>): this;
    find(x: number, y: number, z: number, radius?: number): NodeDatum | undefined;
    on(type: "tick" | "end", listener: (() => void) | null): this;
    stop(): this;
    tick(count?: number): this;
    restart(): this;
  }

  export interface Force<NodeDatum extends SimulationNodeDatum, LinkDatum extends SimulationLinkDatum<NodeDatum>> {
    (alpha: number): void;
    initialize?(nodes: NodeDatum[]): void;
  }

  export function forceSimulation<NodeDatum extends SimulationNodeDatum>(
    nodes?: NodeDatum[],
  ): Simulation<NodeDatum>;

  export function forceLink<NodeDatum extends SimulationNodeDatum, LinkDatum extends SimulationLinkDatum<NodeDatum>>(
    links?: LinkDatum[],
  ): Force<NodeDatum, LinkDatum> & {
    links(links: LinkDatum[]): this;
    id(accessor: (node: NodeDatum) => string | number): this;
    distance(distance: number | ((link: LinkDatum, index: number) => number)): this;
    strength(strength: number | ((link: LinkDatum, index: number) => number)): this;
    iterations(iterations: number): this;
  };

  export function forceManyBody<NodeDatum extends SimulationNodeDatum>(): Force<NodeDatum, SimulationLinkDatum<NodeDatum>> & {
    strength(strength: number | ((node: NodeDatum, index: number) => number)): this;
    theta(theta: number): this;
    distanceMin(distance: number): this;
    distanceMax(distance: number): this;
  };

  export function forceCenter<NodeDatum extends SimulationNodeDatum>(
    x?: number,
    y?: number,
    z?: number,
  ): Force<NodeDatum, SimulationLinkDatum<NodeDatum>>;

  export function forceCollide<NodeDatum extends SimulationNodeDatum>(): Force<NodeDatum, SimulationLinkDatum<NodeDatum>> & {
    radius(radius: number | ((node: NodeDatum, index: number) => number)): this;
    strength(strength: number | ((node: NodeDatum, index: number) => number)): this;
    iterations(iterations: number): this;
  };
}
