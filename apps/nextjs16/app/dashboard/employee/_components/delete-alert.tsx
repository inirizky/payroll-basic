'use client'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { deleteSupplier } from "@/lib/data/supplier/action"
import { Product } from "@/types/product"

import { useRouter } from "next/navigation"
import { toast } from "sonner"

export function DeleteProductDialog({
	product,
	open,
	onOpenChange
}: {
	product: Product
	open: boolean
	onOpenChange: (open: boolean) => void
}) {

	const router = useRouter()

	const handleDelete = async (id: string) => {
		try {
			await deleteSupplier(product.id)
			toast.success("Delete Success")
			onOpenChange(false)
			router.refresh()
		} catch (error) {
			toast.error("Error Delete")
		}
	}
	return (
		<AlertDialog open={open} onOpenChange={onOpenChange} >

			<AlertDialogContent >
				<AlertDialogHeader>
					<AlertDialogTitle >Are you absolutely sure?</AlertDialogTitle>
					<AlertDialogDescription>
						This action cannot be undone. This will permanently delete <span className="text-white"> {product.name}</span> from your
						supplier and remove your data from our servers.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction asChild>
						<Button variant={'destructive'} onClick={() => handleDelete(product.id)}>Delete</Button>
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}
