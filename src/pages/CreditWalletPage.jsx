import React from 'react';
import { ArrowLeftRight, Coins, ShieldCheck, Wallet } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { EmptyState } from '../components/common/EmptyState';

export function CreditWalletPage({ activeMember, onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
              Credit Wallet
            </h1>
            <Badge tone="purple">No Money Required</Badge>
          </div>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Credits power peer-to-peer skill exchanges on SkillSwap.
          </p>
        </div>
      </div>

      {/* Balance Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 flex flex-col justify-between border-violet-200/80 dark:border-violet-500/20">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-violet-700 dark:text-violet-300">
                Available Balance
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight tabular-nums text-zinc-950 dark:text-white">
                {activeMember.credits}{' '}
                <span className="text-lg font-medium text-violet-600 dark:text-violet-400">
                  Credits
                </span>
              </p>
              <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
                Every student starts with 10 onboarding credits so you can book
                your first peer learning sessions right away.
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/25 dark:bg-violet-500/12 dark:text-violet-300">
              <Wallet className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-zinc-100 pt-4 dark:border-white/[0.07]">
            <div>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Starter Grant
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                +10 Credits
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Credits Earned
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                0
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Credits Spent
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-zinc-950 dark:text-zinc-100">
                0
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-zinc-50/70 dark:bg-[#141419]">
          <h2 className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-100">
            How Credits Work
          </h2>
          <ul className="mt-4 space-y-3.5 text-xs text-zinc-600 dark:text-zinc-400">
            <li className="flex items-start gap-2.5">
              <Coins className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>
                <strong className="text-zinc-900 dark:text-zinc-200">
                  Teach One:
                </strong>{' '}
                Host a skill session and earn credits from learners.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ArrowLeftRight className="mt-0.5 h-4 w-4 shrink-0 text-purple-600 dark:text-purple-400" />
              <span>
                <strong className="text-zinc-900 dark:text-zinc-200">
                  Learn One:
                </strong>{' '}
                Redeem credits to book 1-on-1 guidance from peers.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
              <span>
                <strong className="text-zinc-900 dark:text-zinc-200">
                  Fair Exchange:
                </strong>{' '}
                Zero tuition fees or cash payments involved.
              </span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Future Transaction Ledger Placeholder */}
      <EmptyState
        icon={Coins}
        badgeText="Ledger Ready"
        title="No credit transactions yet"
        description="Your credit earnings and session redemptions will be tracked chronologically here once booking and wallet transactions are connected."
        actionLabel="Return to Dashboard"
        onAction={() => onNavigate('dashboard')}
      />
    </div>
  );
}
