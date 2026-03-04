'use client'
import React from 'react'

import { IconCarTurbine, IconChartBar, IconDashboard, IconFileDescription, IconFolder, IconSettings, IconStack2Filled, IconUsers } from '@tabler/icons-react'
import { SidebarContent } from '@/components/ui/sidebar'
import { NavMain } from '@/components/nav-main'
import { NavSecondary } from '@/components/nav-secondary'
import { Workflow } from 'lucide-react'
const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	navMain: [
		{
			title: "Employees",
			url: "/dashboard/employees",
			icon: IconUsers,
		},
		{
			title: "Salaries",
			url: "/dashboard/salaries",
			icon: IconChartBar,
		},
		{
			title: "Payrolls",
			url: "/dashboard/payrolls",
			icon: IconFileDescription,
		},

	],
	// navClouds: [
	//   {
	//     title: "Capture",
	//     icon: IconCamera,
	//     isActive: true,
	//     url: "#",
	//     items: [
	//       {
	//         title: "Active Proposals",
	//         url: "#",
	//       },
	//       {
	//         title: "Archived",
	//         url: "#",
	//       },
	//     ],
	//   },
	//   {
	//     title: "Proposal",
	//     icon: IconFileDescription,
	//     url: "#",
	//     items: [
	//       {
	//         title: "Active Proposals",
	//         url: "#",
	//       },
	//       {
	//         title: "Archived",
	//         url: "#",
	//       },
	//     ],
	//   },
	//   {
	//     title: "Prompts",
	//     icon: IconFileAi,
	//     url: "#",
	//     items: [
	//       {
	//         title: "Active Proposals",
	//         url: "#",
	//       },
	//       {
	//         title: "Archived",
	//         url: "#",
	//       },
	//     ],
	//   },
	// ],
	navSecondary: [

		// {
		//   title: "Get Help",
		//   url: "#",
		//   icon: IconHelp,
		// },
		// {
		//   title: "Search",
		//   url: "#",
		//   icon: IconSearch,
		// },
	],
	// documents: [
	//   {
	//     name: "Data Library",
	//     url: "#",
	//     icon: IconDatabase,
	//   },
	//   {
	//     name: "Reports",
	//     url: "#",
	//     icon: IconReport,
	//   },
	//   {
	//     name: "Word Assistant",
	//     url: "#",
	//     icon: IconFileWord,
	//   },
	// ],
}

export default function AdminSidebar() {
	return (
		<SidebarContent>
			<NavMain items={data.navMain} />
			{/* <NavDocuments items={data.documents} /> */}
			<NavSecondary items={data.navSecondary} className="mt-auto" />
		</SidebarContent>
	)
}
