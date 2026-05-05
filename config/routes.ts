import component from "@/locales/en-US/component";
import { icons } from "antd/lib/image/PreviewGroup";
import path from "path";

export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/baitap1',
		name: 'Baitap1',
		icon: 'PlusCircleOutlined',
		component: './Baitap1',
	},
	{
		path: '/baitap2',
		name: 'Baitap2',
		icon: 'PlusCircleOutlined',
		component: './Baitap2',
	},
	{
		path: '/th02-bai1',
		name: 'th02-bai1',
		icon: 'PlusCircleOutlined',
		component: './th02-bai1'
	},
	{
		path: '/th02-bai2',
		name: 'th02-bai2',
		icon: 'PlusCircleOutlined',
		component: './th02-bai2'
	},
	{
		path: '/th03-quanly',
		name: 'th03-quanly',
		icon: 'PlusCircleOutlined',
		component: './th03-quanly'
	},
	{
		path: '/th04-quanlyvanbang',
		name: 'th04-quanlyvanbang',
		icon: 'PlusCircleOutlined',
		component: './th04-quanlyvanbang'
	},
	{
		path: '/th05',
		name: 'th05',
		icon: 'PlusCircleOutlined',
		component: './th05'
	},
	{
		path: '/th06',
		name: 'th06',
		icon: 'PlusCircleOutlined',
		component: './th06'
	},
	{
		path: '/ktgk',
		name: 'ktgk',
		icon: 'PlusCircleOutlined',
		component: './ktgk'
	},
	{
		path: '/th07',
		name: 'th07',
		icon: 'PlusCircleOutlined',
		component: './th07'
	},
	{
		path: '/th08',
		name: 'th08',
		icon: 'PlusCircleOutlined',
		component: './th08'
	},
	{
		path: '/th09',
		name: 'th09',
		icon: 'PlusCircleOutlined',
		component: './th09'
	},
	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	// {
	// 	path: '/notification',
	// 	routes: [
	// 		{
	// 			path: './subscribe',
	// 			exact: true,
	// 			component: './ThongBao/Subscribe',
	// 		},
	// 		{
	// 			path: './check',
	// 			exact: true,
	// 			component: './ThongBao/Check',
	// 		},
	// 		{
	// 			path: './',
	// 			exact: true,
	// 			component: './ThongBao/NotifOneSignal',
	// 		},
	// 		],
	// 		layout: false,
	// 		hideInMenu: true,
	// 	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
