// File: /src/app/api/sync/route.ts

import { NextResponse } from "next/server"
import { PrismaClient, Prisma } from "@prisma/client"

const localDb = new PrismaClient({
  datasources: {
    db: {
      url: process.env.LOCAL_DATABASE_URL,
    },
  },
})

const remoteDb = new PrismaClient({
  datasources: {
    db: {
      url: process.env.REMOTE_DATABASE_URL,
    },
  },
})

export async function GET() {
  try {
    // Step 1: Get all relevant tables from local DB
    const [
      events,
      competitions,
      teams,
      devices,
      configs,
      records,
      sensorData,
      rankings,
      deviceStatuses,
    ] = await Promise.all([
      localDb.event.findMany(),
      localDb.competition.findMany(),
      localDb.team.findMany(),
      localDb.device.findMany(),
      localDb.deviceConfig.findMany(),
      localDb.record.findMany(),
      localDb.sensorData.findMany(),
      localDb.ranking.findMany(),
      localDb.deviceStatus.findMany(),
    ])

    // Step 2: Push to remote DB
    await Promise.all([
      remoteDb.event.createMany({ data: events, skipDuplicates: true }),
      remoteDb.competition.createMany({ data: competitions, skipDuplicates: true }),
      remoteDb.team.createMany({ data: teams, skipDuplicates: true }),
      remoteDb.device.createMany({ data: devices, skipDuplicates: true }),
      remoteDb.deviceConfig.createMany({
        data: configs.map(c => ({
          ...c,
          settings: c.settings as Prisma.InputJsonValue,
        })),
        skipDuplicates: true,
      }),
      remoteDb.record.createMany({ data: records, skipDuplicates: true }),
      remoteDb.sensorData.createMany({ data: sensorData, skipDuplicates: true }),
      remoteDb.ranking.createMany({ data: rankings, skipDuplicates: true }),
      remoteDb.deviceStatus.createMany({ data: deviceStatuses, skipDuplicates: true }),
    ])

    return NextResponse.json({ message: "Sync complete." })
  } catch (error) {
    console.error("Sync error:", error)
    return NextResponse.json(
      { error: "Sync failed", detail: `${error}` },
      { status: 500 }
    )
  } finally {
    await localDb.$disconnect()
    await remoteDb.$disconnect()
  }
}