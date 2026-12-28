import { ListingFeePage, listingFeeMetadata } from "../../components/ListingFeePage";
export const metadata = listingFeeMetadata("woodlands");
export default function Page() { return <ListingFeePage market="woodlands" />; }
