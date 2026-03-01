import { test, expect } from "bun:test"
import { MultilayerIjump } from "algos/multi-layer-ijump/MultilayerIjump"

test("repro3: keep forward direction available after parent obstacle hit", () => {
  const autorouter = new MultilayerIjump({
    input: {
      layerCount: 2,
      obstacles: [],
      minTraceWidth: 0.15,
      bounds: { minX: -10, minY: -10, maxX: 10, maxY: 10 },
      connections: [
        {
          name: "net.A",
          pointsToConnect: [
            { x: 0, y: 0, layer: "top" },
            { x: 6, y: 0, layer: "top" },
          ],
        },
      ],
    } as any,
  })

  autorouter.startNode = { x: 0, y: 0, l: 0 } as any
  autorouter.goalPoint = { x: 6, y: 0, l: 0 } as any

  autorouter.obstacles = {
    getOrthoDirectionCollisionInfo: (_node: any, dir: any) => ({
      ...dir,
      wallDistance: 10,
      obstacle: null,
    }),
    getObstaclesOverlappingRegion: () => [],
  } as any

  const node = {
    x: 1,
    y: 0,
    l: 0,
    parent: { x: 0, y: 0, l: 0, obstacleHit: { id: "prev" } },
    obstacleHit: null,
  } as any

  const neighbors = autorouter.getNeighbors(node)
  const hasForwardNeighbor = neighbors.some(
    (n) => n.l === 0 && n.x > node.x && Math.abs(n.y - node.y) < 1e-9,
  )

  expect(hasForwardNeighbor).toBe(true)
})
