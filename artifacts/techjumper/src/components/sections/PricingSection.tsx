import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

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
  price: string;
  frequency: string;
  features: string[];
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'estimate-recovery',
    name: 'Estimate Recovery',
    description: 'Follow up on estimates you already sent.',
    price: '$1,500',
    frequency: '/month',
    features: [
      'Old estimates worked again',
      'Follow up the same day',
      'Appointments booked on your calendar',
      'You see what got booked',
    ],
  },
  {
    id: 'lead-coverage',
    name: 'Lead Coverage',
    description: 'Every lead that comes in gets sorted, worked, and covered.',
    price: '$2,500',
    frequency: '/month',
    features: [
      'Calls, forms, and estimates taken in',
      'Follow up without waiting on a desk',
      'Appointments booked on your calendar',
      '100% of the leads on hand get worked',
    ],
    popular: true,
  },
  {
    id: 'full-lead-desk',
    name: 'Full Lead Desk',
    description: 'Coverage, plus intake and booking handled for you.',
    price: '$4,000',
    frequency: '/month',
    features: [
      'Everything in Lead Coverage',
      'Intake from calls, forms, and QR codes',
      'Reminders before the appointment',
      'A monthly look at what was booked',
    ],
  },
];

type CheckoutStatus = 'success' | 'cancel';

export function PricingSection() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [showNotConnected, setShowNotConnected] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<CheckoutStatus | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('checkout');
    if (status === 'success' || status === 'cancel') {
      setCheckoutStatus(status);
    }
  }, []);

  async function handleBuy(planId: string) {
    setLoadingPlan(planId);
    setShowNotConnected(false);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planId }),
      });
      const data: unknown = await response.json().catch(() => null);

      if (
        response.ok &&
        data !== null &&
        typeof data === 'object' &&
        'url' in data &&
        typeof (data as { url?: unknown }).url === 'string'
      ) {
        window.location.href = (data as { url: string }).url;
        return;
      }

      setShowNotConnected(true);
    } catch {
      setShowNotConnected(true);
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative scroll-mt-24 bg-background px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Pricing
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Placeholder plans, for now.
          </p>
        </header>

        {checkoutStatus === 'success' ? (
          <p
            role="status"
            className="mx-auto mb-8 max-w-2xl rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-center text-sm text-foreground"
          >
            Payment went through. Thanks, we will be in touch to get you set up.
          </p>
        ) : null}

        {checkoutStatus === 'cancel' ? (
          <p
            role="status"
            className="mx-auto mb-8 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-center text-sm text-foreground"
          >
            Checkout was canceled. You can pick a plan any time.
          </p>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {pricingTiers.map((tier) => {
            const isLoading = loadingPlan === tier.id;

            return (
              <Card
                key={tier.id}
                className={cn('flex flex-col overflow-hidden', {
                  'border-primary shadow-md': tier.popular,
                })}
              >
                <CardHeader>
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
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <div className="mb-6 flex items-baseline gap-2">
                    <span className="text-3xl font-bold lg:text-5xl">{tier.price}</span>
                    <span className="text-sm text-muted-foreground">{tier.frequency}</span>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="mt-6">
                  <Button
                    type="button"
                    className="h-10 w-full gap-2 px-8"
                    size="lg"
                    variant={tier.popular ? 'default' : 'outline'}
                    onClick={() => void handleBuy(tier.id)}
                    disabled={isLoading}
                    aria-label={`Buy the ${tier.name} plan`}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" aria-hidden="true" />
                        Starting checkout
                      </>
                    ) : (
                      'Buy now'
                    )}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Placeholder prices, for layout only.
        </p>

        {showNotConnected ? (
          <p
            role="status"
            className="mx-auto mt-4 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-center text-sm text-muted-foreground"
          >
            Checkout is not connected to Stripe yet. Email{' '}
            <a
              className="font-medium text-primary underline underline-offset-4"
              href="mailto:partners@techjumper.com"
            >
              partners@techjumper.com
            </a>{' '}
            to get started.
          </p>
        ) : null}
      </div>
    </section>
  );
}
