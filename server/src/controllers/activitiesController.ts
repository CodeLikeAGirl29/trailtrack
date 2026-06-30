import { Response, NextFunction } from "express";
import { z } from "zod";
import { AuthedRequest } from "../types";
import * as activitiesService from "../services/activitiesService";
import { ActivityType } from "@prisma/client";

const activityInputSchema = z.object({
  type: z.nativeEnum(ActivityType),
  title: z.string().min(1),
  date: z.string(),
  distanceKm: z.number().nonnegative(),
  durationMin: z.number().int().nonnegative(),
  elevationGainM: z.number().optional(),
  notes: z.string().optional(),
});

export async function list(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const { type, from, to } = req.query as Record<string, string | undefined>;
    const activities = await activitiesService.listActivities(req.userId!, {
      type: type as ActivityType | undefined,
      from,
      to,
    });
    res.json(activities);
  } catch (err) {
    next(err);
  }
}

export async function getOne(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const activity = await activitiesService.getActivity(req.userId!, req.params.id);
    res.json(activity);
  } catch (err) {
    next(err);
  }
}

export async function create(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const body = activityInputSchema.parse(req.body);
    const activity = await activitiesService.createActivity(req.userId!, body);
    res.status(201).json(activity);
  } catch (err) {
    next(err);
  }
}

export async function update(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const body = activityInputSchema.partial().parse(req.body);
    const activity = await activitiesService.updateActivity(req.userId!, req.params.id, body);
    res.json(activity);
  } catch (err) {
    next(err);
  }
}

export async function remove(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    await activitiesService.deleteActivity(req.userId!, req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
