import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableBody,
  TableHead,
  TableCell,
} from "@/components/ui/table";
export function ResponsiveDataView<T extends { id: string }>({
  rows,
  columns,
}: {
  rows: T[];
  columns: { label: string; render: (row: T) => ReactNode }[];
}) {
  return (
    <>
      <div className="grid gap-3 md:hidden">
        {rows.map((row) => (
          <Card key={row.id}>
            <CardContent>
              <dl className="space-y-3">
                {columns.map((col) => (
                  <div key={col.label}>
                    <dt className="text-xs text-muted-foreground">
                      {col.label}
                    </dt>
                    <dd className="wrap-anywhere">{col.render(row)}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="hidden md:block">
        <Table className="table-fixed">
          <TableHeader>
            <TableRow>
              {columns.map((col) => (
                <TableHead key={col.label}>{col.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                {columns.map((col) => (
                  <TableCell
                    className="whitespace-normal wrap-anywhere"
                    key={col.label}
                  >
                    {col.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
