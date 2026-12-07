<script lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../dist/index.js";

type Props = {
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: string | null) => void;
};

let { onOpenChange, onValueChange }: Props = $props();
</script>

<Collapsible
  open={false}
  animation={false}
  onOpenChange={(next) => {
    onOpenChange?.(next);
  }}
>
  <CollapsibleTrigger>Toggle One-Way</CollapsibleTrigger>
  <CollapsibleContent>One-Way Panel</CollapsibleContent>
</Collapsible>

<Accordion
  type="single"
  value="a"
  animation={false}
  onValueChange={(next: string | null) => {
    onValueChange?.(next);
  }}
>
  <AccordionItem value="a">
    <AccordionTrigger>Alpha</AccordionTrigger>
    <AccordionContent>Alpha content</AccordionContent>
  </AccordionItem>
  <AccordionItem value="b">
    <AccordionTrigger>Beta</AccordionTrigger>
    <AccordionContent>Beta content</AccordionContent>
  </AccordionItem>
</Accordion>
