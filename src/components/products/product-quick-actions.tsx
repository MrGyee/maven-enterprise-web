"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Share2 } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AddToQuoteButton } from "@/components/cart/add-to-quote-button";

export function ProductQuickActions({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const image = product.images[0];
  const href = `/products/${product.categorySlug}/${product.slug}`;

  async function handleShare(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const url = `${window.location.origin}${href}`;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: product.name, url });
      } catch {
        // User dismissed the native share sheet — nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Product link copied to clipboard");
    } catch {
      toast.error("Couldn't copy the link — please try again");
    }
  }

  return (
    <>
      <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
        <Button
          type="button"
          size="icon-sm"
          className="rounded-full bg-background/90 text-foreground shadow hover:bg-background"
          variant="secondary"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setOpen(true);
          }}
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="size-4" />
        </Button>
        <Button
          type="button"
          size="icon-sm"
          className="rounded-full bg-background/90 text-foreground shadow hover:bg-background"
          variant="secondary"
          onClick={handleShare}
          aria-label={`Share ${product.name}`}
        >
          <Share2 className="size-4" />
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md" onClick={(event) => event.stopPropagation()}>
          <DialogHeader>
            <DialogTitle>{product.name}</DialogTitle>
            {product.shortDescription && <DialogDescription>{product.shortDescription}</DialogDescription>}
          </DialogHeader>
          {image && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
              <Image src={image.url} alt={image.alt} fill sizes="400px" className="object-cover" />
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-foreground">
              {product.price
                ? `KES ${product.price.toLocaleString()}${product.priceUnit ? ` ${product.priceUnit}` : ""}`
                : product.priceUnit ?? "Quote on request"}
            </span>
            <Link href={href} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              View full details
            </Link>
          </div>
          <AddToQuoteButton product={product} className="w-full" />
        </DialogContent>
      </Dialog>
    </>
  );
}
