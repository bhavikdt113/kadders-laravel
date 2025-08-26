import Table from "../../../../common/Table";
import TableCell from "../../../../common/TableCell";
import TableHead from "../../../../common/TableHead";
import TableHeadCell from "../../../../common/TableHeadCell";
import TableRow from "../../../../common/TableRow";
import { useArrayTranslation } from "../../../../useArrayTranslation";

export default function PricingTable() {
    const pricingHeaders = useArrayTranslation("pricing_table_headers");
    const pricingRows = useArrayTranslation("pricing_table_rows");

    return (
        <Table>
            <TableHead>
                {pricingHeaders.map((header, index) => (
                    <TableHeadCell key={index}>{header}</TableHeadCell>
                ))}
            </TableHead>

            {pricingRows.map((row, rowIndex) => (
                <TableRow key={rowIndex} roundTop={rowIndex === 0} roundBottom={rowIndex === pricingRows.length - 1}>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.fixed_price}</TableCell>
                    <TableCell>{row.time_material}</TableCell>
                    <TableCell>{row.dedicated_team}</TableCell>
                </TableRow>
            ))}
        </Table>
    );
}