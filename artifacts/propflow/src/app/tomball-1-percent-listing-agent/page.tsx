import { ListingFeePage, listingFeeMetadata } from "../../components/ListingFeePage";
export const metadata = listingFeeMetadata("tomball");
export default function Page() { return <ListingFeePage market="tomball" />; }
