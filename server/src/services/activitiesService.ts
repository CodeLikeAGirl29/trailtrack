import { prisma } from "../lib/prisma";
import { ApiError } from "../middleware/errorHandler";
import { ActivityType } from "@prisma/client";

interface ActivityInput {
  type: ActivityType;
  title: string;
  date: string;
  distanceKm: number;
  durationMin: number;
  elevationGainM?: number;
  notes?: string;
}

export async function listActivities(userId: string, filters: { type?: ActivityType; from?: string; to?: string }) {
  return prisma.activity.findMany({
    where: {
      userId,
      type: filters.type,
      date: {
        gte: filters.from ? new Date(filters.from) : undefined,
        lte: filters.to ? new Date(filters.to) : undefined,
      },
    },
    orderBy: { date: "desc" },
  });
}

export async function getActivity(userId: string, id: string) {
  const activity = await prisma.activity.findFirst({
    where: { id, userId },
    include: { routePoints: { orderBy: { sequence: "asc" } }, photos: true },
  });

  if (!activity) {
    throw new ApiError(404, "NOT_FOUND", "Activity not found");
  }

  return activity;
}

export async function createActivity(userId: string, input: ActivityInput) {
  return prisma.activity.create({
    data: {
      userId,
      type: input.type,
      title: input.title,
      date: new Date(input.date),
      distanceKm: input.distanceKm,
      durationMin: input.durationMin,
      elevationGainM: input.elevationGainM,
      notes: input.notes,
    },
  });
}

export async function updateActivity(userId: string, id: string, input: Partial<ActivityInput>) {
  await getActivity(userId, id); // ensures ownership + existence

  return prisma.activity.update({
    where: { id },
    data: {
      ...input,
      date: input.date ? new Date(input.date) : undefined,
    },
  });
}

export async function deleteActivity(userId: string, id: string) {
  await getActivity(userId, id);
  await prisma.activity.delete({ where: { id } });
}
