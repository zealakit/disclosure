<script lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../dist/index.js";

type Props = {
  onValueChange?: (value: string | null) => void;
};

let { onValueChange }: Props = $props();
let value = $state<string | null>(null);
</script>

<Accordion
  type="single"
  collapsible
  animation={false}
  {value}
  onValueChange={(next: string | null) => {
    value = next;
    onValueChange?.(next);
  }}
>
  <AccordionItem value="general">
    <AccordionTrigger>General</AccordionTrigger>
    <AccordionContent>General content</AccordionContent>
  </AccordionItem>
</Accordion>
