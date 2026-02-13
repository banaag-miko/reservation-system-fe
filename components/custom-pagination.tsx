import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { IQueryParams, PaginationMeta } from "@/lib/@types";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

interface CustomPaginationProps extends PaginationMeta {
    params: IQueryParams;
    onPageChange: (page: IQueryParams) => void;
    totalPages: number;
}

const CustomPagination = ({ page, limit, params, onPageChange, totalPages }: CustomPaginationProps) => {

    return (
        <div className="flex items-center justify-between my-10">
            <Select onValueChange={(value) => onPageChange({ ...params, limit: parseInt(value) })} defaultValue={limit.toString()}>
                <SelectTrigger className="w-45">
                    <SelectValue placeholder="5" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        {[5, 10, 20, 50].map((limit) => (
                            <SelectItem key={limit} value={limit.toString()}>
                                {limit}
                            </SelectItem>
                        ))}
                    </SelectGroup>
                </SelectContent>
            </Select>
            <Pagination className="justify-end">
                <PaginationContent>
                    <PaginationItem>
                        <Button variant="outline" size="icon" disabled={page === 1} onClick={() => onPageChange({ ...params, page: page - 1 })}>
                            <ChevronLeft size={18} className="text-secondary-12" />
                        </Button>
                    </PaginationItem>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <PaginationItem key={i}>
                            <PaginationLink href="#" onClick={() => onPageChange({ ...params, page: i + 1 })} className={page === i + 1 ? 'bg-primary text-white' : ''}>
                                {i + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    <PaginationItem>
                        <Button variant="outline" size="icon" disabled={page === totalPages} onClick={() => onPageChange({ ...params, page: page + 1 })}>
                            <ChevronRight size={18} className="text-secondary-12" />
                        </Button>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )
}

export default CustomPagination