import { fetchFilteredCustomers, fetchCustomersPages } from "@/app/lib/data";
import CustomersTable from "@/app/ui/customers/table";
import { Metadata } from "next";
import { Suspense } from "react";
import { CustomerTableSkeleton } from "@/app/ui/skeletons";
import Pagination from "@/app/ui/invoices/pagination";

export const metadata: Metadata = {
	title: "Customers",
};

export default async function Page(props: {
	searchParams?: Promise<{
		query?: string;
		page?: string;
	}>;
}) {
	const searchParams = await props.searchParams;
	const query = searchParams?.query || "";
	const currentPage = Number(searchParams?.page) || 1;
	const customers = await fetchFilteredCustomers(query, currentPage);
	const totalPages = await fetchCustomersPages(query);
	return (
		<div className="w-full">
			<Suspense fallback={<CustomerTableSkeleton />}>
				<CustomersTable query={query} customers={customers} />
			</Suspense>
			<div className="mt-5 flex w-full justify-center">
				<Pagination totalPages={totalPages} />
			</div>
		</div>
	);
}
