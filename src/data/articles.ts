export interface Article {
	title: string;
	excerpt: string;
	category: string;
	image: string;
	slug: string;
	content: string;
}

export const articles: Article[] = [
	{
		title: 'Memahami Rutinitas Perawatan Kulit',
		excerpt:
			'Memahami langkah dasar perawatan kulit agar rutinitas harian menjadi lebih sederhana.',
		category: 'SKINCARE',
		image: '',
		slug: 'memahami-rutinitas-perawatan-kulit',
		content:
			'Rutinitas perawatan kulit sebaiknya dimulai dengan memahami kebutuhan kulit dan memilih langkah yang sesuai.',
	},
	{
		title: 'Mengenal Produk Beauty dengan Lebih Baik',
		excerpt:
			'Kenali fungsi dan cara memilih produk beauty yang sesuai dengan kebutuhan sehari-hari.',
		category: 'BEAUTY',
		image: '',
		slug: 'mengenal-produk-beauty',
		content:
			'Memahami fungsi sebuah produk membantu kita menggunakan produk dengan lebih tepat dan bijak.',
	},
	{
		title: 'Menjaga Rutinitas Sehat Setiap Hari',
		excerpt:
			'Kebiasaan sederhana yang dapat membantu membangun rutinitas keseharian yang lebih baik.',
		category: 'LIFESTYLE',
		image: '',
		slug: 'menjaga-rutinitas-sehat',
		content:
			'Rutinitas yang baik dibangun dari kebiasaan sederhana yang dilakukan secara konsisten.',
	},
];
