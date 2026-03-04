import { getSession } from '@/lib/auth/session';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
	const session = await getSession()

	if (!session?.user) {
		return redirect('/auth/login')
	}
	try {
		const response = await prisma.department.findMany({
			select: {
				name: true,
				id: true
			}
		});

		return NextResponse.json({
			success: true,
			data: response
		});
	} catch (error) {
		console.log(error);
		return NextResponse.json({
			success: false,
			error: (error as Error).message
		}, { status: 500 });
	}
}
