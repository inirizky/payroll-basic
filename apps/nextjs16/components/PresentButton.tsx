'use client'
import React from 'react'
import { Button } from './ui/button'
import { makePresent } from '@/lib/data/attendance/action'
import { toast } from 'sonner'

export default function PresentButton() {



	async function handlePresent() {



		const res = await makePresent()
		console.log(res);
		if (res.success) {

			return toast.success(res.message)
		} {
			// console.log(res.message);
			return toast.error(res.message)
		}

	}
	return (
		<Button onClick={() => handlePresent()}>Present</Button>
	)
}
