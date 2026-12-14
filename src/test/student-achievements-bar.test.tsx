import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import StudentAchievementsBar from "@/components/StudentAchievementsBar";

describe("StudentAchievementsBar", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("keeps a dismissed announcement hidden for the rest of the session", () => {
    const onDismiss = vi.fn();
    const firstRender = render(<StudentAchievementsBar onDismiss={onDismiss} />);

    expect(screen.getByRole("region", { name: "Student achievements" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss student achiever announcement" }));

    expect(screen.queryByRole("region", { name: "Student achievements" })).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem("iira-student-achievements-dismissed")).toBe("true");
    expect(onDismiss).toHaveBeenCalledOnce();

    firstRender.unmount();
    render(<StudentAchievementsBar />);
    expect(screen.queryByRole("region", { name: "Student achievements" })).not.toBeInTheDocument();
  });
});