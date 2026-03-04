'use client'
import React from 'react'
import { SidebarContent } from './ui/sidebar'
import { NavMain } from './nav-main'
import { IconChartBar, IconDashboard, IconFolder, IconSettings, IconUsers } from '@tabler/icons-react'
import { NavSecondary } from './nav-secondary'
const data = {
	user: {
		name: "shadcn",
		email: "m@example.com",
		avatar: "/avatars/shadcn.jpg",
	},
	navMain: [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: IconDashboard,
		},

		// {
		// 	title: "Analytics",
		// 	url: "#",
		// 	icon: IconChartBar,
		// },
		// {
		// 	title: "Supplier",
		// 	url: "/dashboard/supplier",
		// 	icon: IconFolder,
		// },
		// {
		// 	title: "Team",
		// 	url: "/dashboard/teams",
		// 	icon: IconUsers,
		// },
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
		{
			title: "Settings",
			url: "settings",
			icon: IconSettings,
		},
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

export default function ContentSidebar() {
	return (
		<SidebarContent>
			<NavMain items={data.navMain} />
			{/* <NavDocuments items={data.documents} /> */}
			<NavSecondary items={data.navSecondary} className="mt-auto" />
		</SidebarContent>
	)
}
