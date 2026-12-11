import { Check } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface PricingTier {
  id: string;
  name: string;
  description: string;
  button: string;
  features: string[];
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'agent-based',
    name: 'Agent-Based',
    description: 'Pay per used agent and select from our suite.',
    button: 'Get started',
    features: ['Pay per used agent', 'Select from our suite'],
  },
  {
    id: 'subscription-based',
    name: 'Subscription-Based',
    description:
      'Pay us a monthly subscription to build alongside you, unlocking all of our pre-defined agents and service hours to build them with you.',
    button: 'Get started',
    features: [
      'Monthly subscription',
      'Build alongside you',
      'All of our pre-defined agents',
      'Service hours to build them with you',
    ],
    popular: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    description: 'A setup scoped to your business, built around the agents and service you need.',
    button: 'Talk to us',
    features: ['Scoped to your business', 'The agents and service you need'],
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative scroll-mt-24 bg-background px-5 py-10 sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-8 text-center sm:mb-10">
          <h2 className="font-serif text-[1.625rem] font-semibold leading-tight tracking-tight text-foreground sm:text-4xl sm:leading-10">
            Pricing
          </h2>
        </header>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {pricingTiers.map((tier) => {
            return (
              <Card
                key={tier.id}
                className={cn('flex flex-col gap-4 overflow-hidden py-4 sm:gap-6 sm:py-6', {
                  'border-primary shadow-md': tier.popular,
                })}
              >
                <CardHeader className="px-4 sm:px-6">
                  <div className="flex items-center justify-between gap-4">
                    <CardTitle className="text-xl font-bold lg:text-2xl">
                      {tier.name}
                    </CardTitle>
                    {tier.popular ? (
                      <Badge className="rounded-full px-2.5 py-0.5 font-semibold">
                        Popular
                      </Badge>
                    ) : null}
                  </div>
                  <CardDescription className="text-[0.9375rem] sm:text-sm">
                    {tier.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="hidden flex-1 flex-col px-4 sm:flex sm:px-6">
                  <ul className="flex flex-col gap-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-primary-text" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-4 px-4 sm:mt-6 sm:px-6">
                  <Button
                    asChild
                    className="h-10 min-h-12 w-full gap-2 px-8 sm:min-h-10"
                    size="lg"
                    variant={tier.popular ? 'default' : 'outline'}
                  >
                    <a
                      href="#get-started"
                      aria-label={`${tier.button} with the ${tier.name} plan`}
                    >
                      {tier.button}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
