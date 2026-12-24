import { LARGER_SIZES_NOTE, type Product, hasLargerSizesOnOrder } from "@/lib/products";

/** Other names, types, sizes and per-size specs (e.g. pieces per gram), or a "shared on enquiry" row when none are known yet. */
export function ProductSpecTable({ product }: { product: Product }) {
  return (
    <table className="my-5.5 w-full border-collapse text-[15px]">
      <tbody>
        {product.alsoCalled ? (
          <tr className="border-b">
            <th scope="row" className="w-[38%] py-2.75 pr-3 text-left align-top font-semibold">
              Also called
            </th>
            <td className="py-2.75 text-muted-foreground">{product.alsoCalled.join(", ")}</td>
          </tr>
        ) : null}
        {product.types ? (
          <tr className="border-b">
            <th scope="row" className="w-[38%] py-2.75 pr-3 text-left align-top font-semibold">
              Types
            </th>
            <td className="py-2.75 text-muted-foreground">{product.types.join(", ")}</td>
          </tr>
        ) : null}
        {product.variants && product.variants.length > 0 ? (
          product.variants.map((variant) => (
            <tr key={variant.label} className="border-b">
              <th scope="row" className="w-[38%] py-2.75 pr-3 text-left align-top font-mono text-[14px] font-medium">
                {variant.label}
              </th>
              <td className="py-2.75 text-muted-foreground">
                {variant.spec ? (
                  <span className="font-mono text-[13.5px]">{variant.spec}</span>
                ) : (
                  "Ask for weight per piece"
                )}
              </td>
            </tr>
          ))
        ) : (
          <tr className="border-b">
            <th scope="row" className="w-[38%] py-2.75 text-left font-semibold">
              Sizes
            </th>
            <td className="py-2.75 text-muted-foreground">Shared on enquiry</td>
          </tr>
        )}
        {hasLargerSizesOnOrder(product) ? (
          <tr>
            <td colSpan={2} className="py-2.75 text-muted-foreground">
              {LARGER_SIZES_NOTE}
            </td>
          </tr>
        ) : null}
      </tbody>
    </table>
  );
}
