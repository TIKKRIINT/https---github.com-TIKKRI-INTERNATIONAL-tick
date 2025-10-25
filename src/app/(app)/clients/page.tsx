import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { deals } from "@/lib/deals";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  ArrowUpDown,
  ChevronDown,
  ListFilter,
  MoreHorizontal,
} from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const stageColors = {
  Qualification: "bg-yellow-200 text-yellow-800",
  "Negotiation/Review": "bg-gray-200 text-gray-800",
  "Needs Analysis": "bg-green-200 text-green-800",
  "Identify Decision Makers": "bg-orange-200 text-orange-800",
  "Value Proposition": "bg-blue-200 text-blue-800",
  "Proposal/Price Quote": "bg-indigo-200 text-indigo-800",
};

const dateColors = {
  "JUN 29": "bg-green-200 text-green-800",
  "APR 9": "bg-red-200 text-red-800",
  "MAY 18": "bg-red-200 text-red-800",
  "JUN 4": "bg-green-200 text-green-800",
  "JUN 7": "bg-red-200 text-red-800",
  "JUN 30": "bg-green-200 text-green-800",
  "MAY 26": "bg-red-200 text-red-800",
};

export default function DealsPage() {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Total Records 15</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1">
            <ListFilter className="h-3.5 w-3.5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1">
                100 Records Per Page
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>50 Records Per Page</DropdownMenuItem>
              <DropdownMenuItem>100 Records Per Page</DropdownMenuItem>
              <DropdownMenuItem>200 Records Per Page</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <span className="text-sm text-muted-foreground mr-2">1-15</span>
              <PaginationItem>
                <PaginationPrevious href="#" size="sm" />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" size="sm" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="w-[50px]">
              <Checkbox />
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm">
                Deal Name
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm">
                Amount
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>Stage</TableHead>
            <TableHead>
              <Button variant="ghost" size="sm">
                Closing Date
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>
              <Button variant="ghost" size="sm">
                Account Name
                <ArrowUpDown className="ml-2 h-4 w-4" />
              </Button>
            </TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {deals.map((deal) => (
            <TableRow key={deal.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Checkbox checked={!!deal.date} />
                  {deal.date && (
                    <Badge
                      className={`font-semibold ${
                        (dateColors as any)[deal.date]
                      }`}
                    >
                      {deal.date}
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell className="font-medium">{deal.dealName}</TableCell>
              <TableCell>
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 2,
                }).format(deal.amount)}
              </TableCell>
              <TableCell>
                <Badge
                  className={`font-semibold ${
                    (stageColors as any)[deal.stage]
                  }`}
                >
                  {deal.stage}
                </Badge>
              </TableCell>
              <TableCell>{deal.closingDate}</TableCell>
              <TableCell>{deal.accountName}</TableCell>
              <TableCell>
                <MoreHorizontal className="h-4 w-4" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
