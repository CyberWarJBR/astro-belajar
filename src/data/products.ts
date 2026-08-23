export interface Product {
	name: string;
	description: string;
	category: string;
	image: string;
	slug: string;
	whatsapp: string;
	shopee: string;
	tokopedia: string;
	tiktok: string;
}

export const products: Product[] = [
	{
		name: 'Skincare',
		description: 'Produk perawatan kulit untuk rutinitas harian.',
		category: 'SKINCARE',
		image: '',
		slug: 'skincare',
		whatsapp: '',
		shopee: '',
		tokopedia: '',
		tiktok: '',
	},
	{
		name: 'Beauty',
		description: 'Produk untuk melengkapi rutinitas kecantikanmu.',
		category: 'BEAUTY',
		image: '',
		slug: 'beauty',
		whatsapp: '',
		shopee: '',
		tokopedia: '',
		tiktok: '',
	},
	{
		name: 'Vitamins',
		description: 'Pilihan produk untuk mendukung keseharian.',
		category: 'VITAMINS',
		image: '',
		slug: 'vitamins',
		whatsapp: '',
		shopee: '',
		tokopedia: '',
		tiktok: '',
	},
];
