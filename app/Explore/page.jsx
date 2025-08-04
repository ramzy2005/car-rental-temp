"use client";

import Carcard from "../../components/Carcard";
import {
	Pagination,
	PaginationContent,
	PaginationItem,
	PaginationPrevious,
	PaginationNext,
	PaginationLink,
} from "@/components/ui/pagination";
import { useState } from "react";

// car data
const cars = [
	{
		brand: "Hyundai",
		image: "/car1.jpg",
		price: "100,000",
		oldPrice: "200,000",
		rating: 4.5,
		discount: "50% OFF",
	},
	{
		brand: "BMW",
		image:
			"https://cdn.motor1.com/images/mgl/jlwrMo/s1/novo-bmw-serie-3-2027---projecao.webp",
		price: "20,000",
		oldPrice: "24,900",
		rating: 6.5,
		badge: "New",
	},
	{
		brand: "Chevrolet",
		image:
			"https://hips.hearstapps.com/hmg-prod/images/2024-chevrolet-blazer-001-66744e0f35908.jpg?crop=0.694xw:0.521xh;0.128xw,0.340xh&resize=1200:*",
		price: "500,000",
		oldPrice: "700,500",
		rating: 7.5,
		discount: "29% OFF",
	},
	{
		brand: "Mazda",
		image:
			"https://media.ed.edmunds-media.com/mazda/cx-5/2025/oem/2025_mazda_cx-5_4dr-suv_25-carbon-turbo_fq_oem_1_1600.jpg",
		price: "60,0000",
		oldPrice: "100,000",
		rating: 9.5,
		badge: "New",
	},
	{
		brand: "Toyota",
		image:
			"https://www.usnews.com/object/image/00000196-87fe-d0ce-abdf-efff5fb10000/usnpx-25toyota4runner-jmv-0701.jpg?update-time=1746038316528&size=responsive640&format=webp " ,
		price: "30,000",
		oldPrice: "35,000",
		rating: 8.2,
		discount: "14% OFF",
	},
	{
		brand: "Ford",
		image:
			"https://www.ford.com.ph/content/dam/Ford/ph/home/tabs/raptor-banner.webp",
		price: "45,000",
		oldPrice: "50,000",
		rating: 8.8,
		badge: "New",
	},
	{
		brand: "Honda",
		image:
			"https://cdn.honda.co.za/main-03/general/homepage/Honda_HomePage_Tiles_Cars.webp",
		price: "27,000",
		oldPrice: "32,000",
		rating: 7.9,
		discount: "16% OFF",
	},
	{
		brand: "Mercedes",
		image:
			"https://cdn.motor1.com/images/mgl/KbnBBG/s1/mercedes-benz-a-klasse-2023.webp",
		price: "60,000",
		oldPrice: "70,000",
		rating: 9.1,
		badge: "New",
	},
	{
		brand: "Kia",
		image:
			"https://img.sm360.ca/images//article/groupe-ford-st-basile/129956/file/p13-b3-3-motor1718821249025.jpg",
		price: "25,000",
		oldPrice: "28,000",
		rating: 7.2,
		discount: "11% OFF",
	},
	{
		brand: "Audi",
		image:
			"https://www.thedrive.com/wp-content/uploads/2025/01/e-RS-6-exterior-prime-IMG_9808.jpg?quality=85",
		price: "55,000",
		oldPrice: "60,000",
		rating: 8.5,
		badge: "New",
	},
	{
		brand: "Volkswagen",
		image:
			"https://im.qccdn.fr/node/actualite-volkswagen-id-5-premieres-impressions-101668/thumbnail_800x480px-138542.jpg",
		price: "23,000",
		oldPrice: "27,000",
		rating: 7.7,
		discount: "15% OFF",
	},
	{
		brand: "Nissan",
		image:
			"https://media.autoexpress.co.uk/image/private/s--ZNJzcLCS--/f_auto,t_primary-image-mobile@1/v1732538880/autoexpress/2024/11/Nissan%20X-Trail%20N-Trek%20e-Power%20e-4ORCE-8.jpg",
		price: "21,000",
		oldPrice: "25,000",
		rating: 7.4,
		badge: "New",
	},
	{
		brand: "Subaru",
		image:
			"https://di-uploads-pod47.dealerinspire.com/hellosubaruofvalencia/uploads/2025/05/25_FOR_gallery_ext_01.jpg",
		price: "26,000",
		oldPrice: "30,000",
		rating: 7.8,
		discount: "13% OFF",
	},
	{
		brand: "Peugeot",
		image:
			"https://businessplus.ie/wp-content/uploads/2024/07/3008.jpg",
		price: "22,000",
		oldPrice: "26,000",
		rating: 7.1,
		badge: "New",
	},
	{
		brand: "Renault",
		image:
			"https://images.cdn.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/1-peugeot-508-front-driving.jpg?itok=tmyBFWIw",
		price: "24,000",
		oldPrice: "28,000",
		rating: 7.3,
		discount: "14% OFF",
	},
	{
		brand: "Fiat",
		image:
			"https://www.kojiauto.hr/wp-content/uploads/2017/04/Fiat-124.jpg",
		price: "19,000",
		oldPrice: "22,000",
		rating: 6.9,
		badge: "New",
	},
	{
		brand: "Jeep",
		image:
			"https://images.cdn.autocar.co.uk/sites/autocar.co.uk/files/jeep-wrangler-review-2024-01-cornering-front.jpg",
		price: "35,000",
		oldPrice: "40,000",
		rating: 8.0,
		discount: "12% OFF",
	},
	// --- PAGE 2 ---
	{
		brand: "Volvo",
		image:
			"https://images.app.ridemotive.com/orbfi29sp6y982t3os1o78y7kdcr",
		price: "50,000",
		oldPrice: "55,000",
		rating: 8.6,
		badge: "New",
	},
	{
		brand: "Lexus",
		image:
			"https://media.ed.edmunds-media.com/lexus/ux/2025/oem/2025_lexus_ux_4dr-suv_300h-f-sport-handling_fq_oem_1_600.jpg",
		price: "58,000",
		oldPrice: "63,000",
		rating: 9.0,
		discount: "8% OFF",
	},
	{
		brand: "Porsche",
		image:
			"https://media.ed.edmunds-media.com/porsche/macan/2025/oem/2025_porsche_macan_4dr-suv_4-electric_fq_oem_1_1280.jpg",
		price: "120,000",
		oldPrice: "135,000",
		rating: 9.8,
		badge: "New",
	},
	{
		brand: "Genesis",
		image:
			"https://www.carscoops.com/wp-content/uploads/2021/12/Genesis-GV90-a.jpg",
		price: "65,000",
		oldPrice: "70,000",
		rating: 8.9,
		discount: "7% OFF",
	},
	{
		brand: "Infiniti",
		image:
			"https://www.slashgear.com/img/gallery/the-15-best-infiniti-cars-of-all-time/l-intro-1656097839.jpg",
		price: "48,000",
		oldPrice: "53,000",
		rating: 8.3,
		badge: "New",
	},
	{
		brand: "Opel",
		image:
			"https://www.automobile-magazine.fr/asset/cms/840x394/229818/config/176847/les-commandes-de-lopel-grandland-sont-ouvertes-les-prix-debutent-a-37-000-eur-et-grimpent-jusqua-45-990-eur.jpg",
		price: "18,000",
		oldPrice: "21,000",
		rating: 6.8,
		discount: "14% OFF",
	},
	{
		brand: "Citroen",
		image:
			"https://www.bassettsgroup.co.uk/images/blog/citroen-c5-x-list.jpg",
		price: "20,000",
		oldPrice: "23,000",
		rating: 7.0,
		badge: "New",
	},
	{
		brand: "Suzuki",
		image:
			"https://cdn.motor1.com/images/mgl/YAgGer/s1/4x3/suzuki-jimny-horizon-2024.webp",
		price: "17,000",
		oldPrice: "20,000",
		rating: 6.7,
		discount: "15% OFF",
	},
	{
		brand: "Skoda",
		image:
			"https://images.carexpert.com.au/cms/v1/media/2023-10-skoda-karoq-style-matt-campbell-hero-16x9-1.jpg",
		price: "22,000",
		oldPrice: "25,000",
		rating: 7.2,
		badge: "New",
	},
	{
		brand: "Mini",
		image:
			"https://assets-eu-01.kc-usercontent.com/fb793c58-315a-0196-d3af-7c9c2613d52c/669bb5e3-d969-461d-bfb7-4c083175a277/P90543038_highRes_mini-john-cooper-wor.jpg?w=1280&q=100&auto=format",
		price: "25,000",
		oldPrice: "28,000",
		rating: 7.5,
		discount: "11% OFF",
	},
	{
		brand: "Mitsubishi",
		image:
			"https://media.drive.com.au/obj/tx_q:50,rs:auto:1920:1080:1/driveau/upload/cms/uploads/bf180026-8802-540c-b315-d9a0e9350000",
		price: "16,000",
		oldPrice: "19,000",
		rating: 6.5,
		badge: "New",
	},
	{
		brand: "Alfa Romeo",
		image:
			"https://media.ed.edmunds-media.com/alfa-romeo/stelvio/2025/oem/2025_alfa-romeo_stelvio_4dr-suv_tributo-italiano_fq_oem_1_1280.jpg",
		price: "40,000",
		oldPrice: "45,000",
		rating: 8.1,
		discount: "11% OFF",
	},
	{
		brand: "Jaguar",
		image:
			"https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1701951836/autoexpress/2023/12/Jaguar%20XF%20Sportbrake%202024%20drive.jpg",
		price: "80,000",
		oldPrice: "90,000",
		rating: 9.2,
		badge: "New",
	},
	{
		brand: "Land Rover",
		image:
			"https://s.yimg.com/ny/api/res/1.2/27x01dhAtRpdL9P_N1APQw--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD04Mjg-/https://media.zenfs.com/en/autocar_articles_778/febed9c0fac6f7e8f1f8ecdde48d967e",
		price: "85,000",
		oldPrice: "95,000",
		rating: 9.3,
		discount: "11% OFF",
	},
	{
		brand: "Tesla",
		image:
			"https://www.motortrend.com/files/67a2770e2906d20008bad29f/1-2025-tesla-cybertruck-front-view.jpg",
		price: "100,000",
		oldPrice: "110,000",
		rating: 9.7,
		badge: "New",
	},
	{
		brand: "Dacia",
		image:
			"https://www.carscoops.com/wp-content/uploads/2025/02/Dacia-Duster-Extreme-TCe-130-4%C3%974-Redust-Sport-1.jpg",
		price: "15,000",
		oldPrice: "18,000",
		rating: 6.6,
		discount: "17% OFF",
	},
	{
		brand: "Seat",
		image:
			"https://images.prismic.io/carwow/d208d463-ada4-44dc-904d-8676513704f8_Seat+Ateca+2023+exterior+1.jpg",
		price: "21,000",
		oldPrice: "24,000",
		rating: 7.4,
		badge: "New",
	},
];

const PAGE_SIZE = 18;

export default function Page() {
	const [page, setPage] = useState(0);

	const pageCount = Math.ceil(cars.length / PAGE_SIZE);
	const start = page * PAGE_SIZE;
	const end = start + PAGE_SIZE;
	const pagedCars = cars.slice(start, end);

	return (
		<div className="max-w-5xl mx-auto mt-10 pb-10">
			
			<div className="flex justify-center">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {pagedCars.map((car, index) => (
      <Carcard
        key={start + index}
        id={start + index}
        brand={car.brand}
        image={car.image}
        price={car.price}
        oldPrice={car.oldPrice ? `${car.oldPrice} ` : undefined}
        rating={car.rating}
        isFavorite={true}
        badge={car.discount ? car.discount : car.badge}
      />
    ))}
  </div>
</div>

			<Pagination className="mt-16 flex justify-center cursor-pointer">
				<PaginationContent>
					<PaginationItem>
						<PaginationPrevious
							onClick={() => setPage((p) => Math.max(0, p - 1))}
							disabled={page === 0}
							className={
								page === 0 ? "pointer-events-none  opacity-50" : ""
							}
						/>
					</PaginationItem>
					{[...Array(pageCount)].map((_, i) => (
						<PaginationItem key={i}>
							<PaginationLink
								isActive={i === page}
								onClick={() => setPage(i)}
								className={i === page ? "bg-primary text-white" : ""}
							>
								{i + 1}
							</PaginationLink>
						</PaginationItem>
					))}
					<PaginationItem>
						<PaginationNext
							onClick={() => setPage((p) => (end < cars.length ? p + 1 : p))}
							disabled={end >= cars.length}
							className={
								end >= cars.length ? "pointer-events-none opacity-50" : ""
							}
						/>
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
}
