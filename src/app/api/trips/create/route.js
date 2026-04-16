export async function POST(req) {
  const session = await getServerSession();

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title } = await req.json();

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  const trip = await prisma.trip.create({
    data: {
      title,
      userId: user.id,
    },
  });

  return Response.json(trip);
}