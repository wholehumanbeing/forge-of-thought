import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Scene3D from "../Scene3D";

vi.mock("@react-three/fiber", () => ({
  // jsdom has no WebGL. Test the scene's React shell independently.
  Canvas: () => <div data-testid="scene-canvas" />,
  useFrame: vi.fn(),
  useThree: vi.fn(),
}));

vi.mock("@react-three/drei", () => ({ PointerLockControls: () => null }));

describe("Scene3D", () => {
  it("mounts the scene canvas", () => {
    render(<Scene3D nodes={[]} />);
    expect(screen.getByTestId("scene-canvas")).toBeTruthy();
  });
});
