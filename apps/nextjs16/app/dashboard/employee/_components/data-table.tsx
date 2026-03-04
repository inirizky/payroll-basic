"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import {
	ColumnDef,
	ColumnFiltersState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	SortingState,
	useReactTable,
	VisibilityState
} from "@tanstack/react-table"
import { IconDotsVertical, IconPencil, IconSearch, IconTrash } from "@tabler/icons-react"
import ProductForm from "./product-form"
import { Product } from "@/types/product"


// --- DIALOG COMPONENTS ---

function EditEmployeeDialog({
	employee,
	open,
	onOpenChange
}: {
	employee: Product
	open: boolean
	onOpenChange: (open: boolean) => void
}) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px]">
				<DialogHeader>
					<DialogTitle>Edit Employee</DialogTitle>
					<DialogDescription>
						Update the employee details below.
					</DialogDescription>
				</DialogHeader>
				<ProductForm data={employee} onOpenChange={onOpenChange} />
			</DialogContent>
		</Dialog>
	)
}

function AddEmployeeDialog({
	open,
	onOpenChange
}: {
	open: boolean
	onOpenChange: (open: boolean) => void
}) {
	return (
		<Dialog modal={true} open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px]">
				<DialogHeader>
					<DialogTitle>Add Employee</DialogTitle>
					<DialogDescription>
						Fill in the employee details below.
					</DialogDescription>
				</DialogHeader>
				<ProductForm onOpenChange={onOpenChange} />
			</DialogContent>
		</Dialog>
	)
}

function DeleteEmployeeDialog({
	employee,
	open,
	onOpenChange
}: {
	employee: Product
	open: boolean
	onOpenChange: (open: boolean) => void
}) {
	const handleDelete = async () => {
		// TODO: Implement delete employee action
		console.log("Delete employee:", employee.id)
		onOpenChange(false)
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[425px]">
				<DialogHeader>
					<DialogTitle>Delete Employee</DialogTitle>
					<DialogDescription>
						Are you sure you want to delete this employee? This action cannot be undone.
					</DialogDescription>
				</DialogHeader>
				<div className="flex justify-end gap-3 mt-4">
					<Button variant="outline" onClick={() => onOpenChange(false)}>
						Cancel
					</Button>
					<Button variant="destructive" onClick={handleDelete}>
						Delete
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	)
}

// --- MAIN TABLE COMPONENT ---

export function DataTable({
	data,
}: {
	data: any
}) {
	const [showAddDialog, setShowAddDialog] = React.useState(false)
	const [sorting, setSorting] = React.useState<SortingState>([])
	const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
	const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
	const [rowSelection, setRowSelection] = React.useState({})
	const [globalFilter, setGlobalFilter] = React.useState("")

	const columns: ColumnDef<Product>[] = [
		{
			id: "select",
			header: ({ table }) => (
				<Checkbox
					checked={
						table.getIsAllPageRowsSelected() ||
						(table.getIsSomePageRowsSelected() && "indeterminate")
					}
					onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
					aria-label="Select all"
				/>
			),
			cell: ({ row }) => (
				<Checkbox
					checked={row.getIsSelected()}
					onCheckedChange={(value) => row.toggleSelected(!!value)}
					aria-label="Select row"
				/>
			),
			enableSorting: false,
			enableHiding: false,
		},
		{
			accessorKey: "nik",
			header: "NIK",
			cell: ({ row }) => (
				<div className="text-sm font-mono">{row.getValue("nik") ?? "-"}</div>
			),
		},
		{
			header: "Name",
			accessorFn: (row) => row.name ?? "",
			cell: ({ row }) => (
				<div className="font-medium">{row.original?.name ?? "-"}</div>
			),
			enableGlobalFilter: true,
		},
		{
			accessorKey: "department",
			header: "Department",
			cell: ({ row }) => (
				<div className="text-muted-foreground">
					{row.original?.department || "-"}
				</div>
			),
		},
		{
			accessorKey: "position",
			header: "Position",
			cell: ({ row }) => (
				<div className="text-muted-foreground">
					{row.original?.position || "-"}
				</div>
			),
		},
		{
			accessorKey: "salary",
			header: "Base Salary",
			cell: ({ row }) => {
				const baseSalary = row.original?.salary?.baseSalary
				return (
					<div className="font-mono text-sm font-medium">
						{baseSalary != null
							? `Rp ${baseSalary.toLocaleString("id-ID")}`
							: "-"}
					</div>
				)
			},
		},
		{
			accessorKey: "joinDate",
			header: "Hire Date",
			cell: ({ row }) => {
				const date = row.getValue("joinDate") as string
				if (!date) return <div className="text-sm">-</div>
				return (
					<div className="text-sm">
						{new Date(date).toLocaleDateString("id-ID", {
							day: "2-digit",
							month: "short",
							year: "numeric",
						})}
					</div>
				)
			},
		},
		{
			accessorKey: "status",
			header: "Status",
			cell: ({ row }) => {
				const status = row.getValue("status") as string
				return (
					<span
						className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${status === "ACTIVE"
								? "bg-green-100 text-green-700"
								: "bg-red-100 text-red-700"
							}`}
					>
						{status ?? "-"}
					</span>
				)
			},
		},
		{
			id: "actions",
			cell: ({ row }) => {
				const [showEditDialog, setShowEditDialog] = React.useState(false)
				const [showDeleteDialog, setShowDeleteDialog] = React.useState(false)

				const employee = row.original

				return (
					<>
						<EditEmployeeDialog
							employee={employee}
							open={showEditDialog}
							onOpenChange={setShowEditDialog}
						/>

						<DeleteEmployeeDialog
							employee={employee}
							open={showDeleteDialog}
							onOpenChange={setShowDeleteDialog}
						/>

						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="ghost" className="h-8 w-8 p-0">
									<span className="sr-only">Open menu</span>
									<IconDotsVertical className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuLabel>Actions</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<DropdownMenuItem onClick={() => setShowEditDialog(true)}>
									<IconPencil className="mr-2 h-4 w-4" /> Edit
								</DropdownMenuItem>
								<DropdownMenuItem
									className="text-red-600"
									onClick={() => setShowDeleteDialog(true)}
								>
									<IconTrash className="mr-2 h-4 w-4" /> Delete
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</>
				)
			},
		},
	]

	const table = useReactTable({
		data,
		columns,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		onColumnVisibilityChange: setColumnVisibility,
		onRowSelectionChange: setRowSelection,
		onGlobalFilterChange: setGlobalFilter,
		state: {
			sorting,
			columnFilters,
			columnVisibility,
			rowSelection,
			globalFilter,
		},
	})

	return (
		<div className="w-full space-y-6">
			{/* Header & Search Bar */}
			<div className="flex items-center justify-between gap-4">
				<div className="flex items-center gap-2 flex-1">
					<div className="relative max-w-sm w-full">
						<IconSearch className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input
							placeholder="Search employees..."
							value={globalFilter ?? ""}
							onChange={(event) => setGlobalFilter(event.target.value)}
							className="pl-8 h-10"
						/>
					</div>
				</div>

				<AddEmployeeDialog
					open={showAddDialog}
					onOpenChange={setShowAddDialog}
				/>

				<Button onClick={() => setShowAddDialog(true)}>
					Add New Employee
				</Button>
			</div>

			{/* Table Content */}
			<div className="rounded-md border">
				<Table>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<TableHead key={header.id}>
										{header.isPlaceholder
											? null
											: flexRender(
												header.column.columnDef.header,
												header.getContext()
											)}
									</TableHead>
								))}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={row.getIsSelected() && "selected"}
								>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext()
											)}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									className="h-24 text-center"
								>
									No employees found.
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			{/* Pagination */}
			<div className="flex items-center justify-end space-x-2 py-4">
				<div className="flex-1 text-sm text-muted-foreground">
					{table.getFilteredSelectedRowModel().rows.length} of{" "}
					{table.getFilteredRowModel().rows.length} row(s) selected.
				</div>
				<div className="space-x-2">
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
					>
						Previous
					</Button>
					<Button
						variant="outline"
						size="sm"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
					>
						Next
					</Button>
				</div>
			</div>
		</div>
	)
}