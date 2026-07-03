import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ status: 'ok', service: 'Regalia Events' })
}

export async function POST() {
  return NextResponse.json({ status: 'ok' })
}
