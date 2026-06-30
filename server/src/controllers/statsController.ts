import { Response, NextFunction } from "express";
import { AuthedRequest } from "../types";
import { prisma } from "../lib/prisma";

export async function summary(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const period = (req.query.period as string) ?? "all";
    const now = new Date();
    let from: Date | undefined;

    if (period === "month") {
      from = new Date(now.getFullYear(), now.getMonth(), 1);
    } else if (period === "year") {
      from = new Date(now.getFullYear(), 0, 1);
    }

    const activities = await prisma.activity.findMany({
      where: { userId: req.userId!, date: from ? { gte: from } : undefined },
      select: { distanceKm: true, durationMin: true, elevationGainM: true },
    });

    const totals = activities.reduce(
      (acc, a) => {
        acc.totalDistanceKm += a.distanceKm;
        acc.totalDurationMin += a.durationMin;
        acc.totalElevationGainM += a.elevationGainM ?? 0;
        return acc;
      },
      { totalDistanceKm: 0, totalDurationMin: 0, totalElevationGainM: 0 }
    );

    res.json({ ...totals, activityCount: activities.length });
  } catch (err) {
    next(err);
  }
}
