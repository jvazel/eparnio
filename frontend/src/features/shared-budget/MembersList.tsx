import { RefreshCw, ShieldCheck, UserMinus, Users } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DropdownSelect } from '../../components/ui/DropdownSelect';
import { useTranslation } from '../../i18n';
import type { BudgetMember, BudgetMemberRole } from '../../types/budget.types';
import { formatCurrency } from '../../utils/format';

export interface MembersListProps {
  members: BudgetMember[];
  ownerId: string;
  currentUserId?: string;
  inviteCode?: string;
  isBusy?: boolean;
  onChangeMemberRole?: (userId: string, role: Extract<BudgetMemberRole, 'editor' | 'viewer'>) => Promise<void> | void;
  onRemoveMember?: (userId: string) => Promise<void> | void;
  onRegenerateInvite?: () => Promise<void> | void;
}

const ROLE_LABEL_KEYS: Record<BudgetMemberRole, string> = {
  owner: 'roleOwner',
  editor: 'roleEditor',
  viewer: 'roleViewer'
};

const ROLE_TONES: Record<BudgetMemberRole, 'violet' | 'blue' | 'neutral'> = {
  owner: 'violet',
  editor: 'blue',
  viewer: 'neutral'
};

/**
 * Liste et gestion des membres d'un espace budgétaire (rôles, révocation/régénération du code, retrait).
 */
export function MembersList({
  members,
  ownerId,
  currentUserId,
  inviteCode,
  isBusy = false,
  onChangeMemberRole,
  onRemoveMember,
  onRegenerateInvite
}: MembersListProps) {
  const { t, language } = useTranslation('savingsSharedDomain');
  const isEn = language === 'en';
  const [pendingRemoveUserId, setPendingRemoveUserId] = useState<string | null>(null);
  const [isConfirmingLeave, setIsConfirmingLeave] = useState(false);
  const isOwner = Boolean(currentUserId && ownerId === currentUserId);
  const currentMember = members.find((m) => m.userId === currentUserId);

  return (
    <section aria-label={t('membersSectionAria')} className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Users className="h-4 w-4" aria-hidden="true" />
          </span>
          <h3 className="text-sm font-bold text-slate-900">
            {t('membersHeading', { count: members.length })}
          </h3>
        </div>
        {inviteCode ? (
          <Badge tone="violet">{t('membersCodeBadge', { code: inviteCode })}</Badge>
        ) : null}
      </div>

      <ul className="space-y-2">
        {members.map((member, index) => {
          const isMe = member.userId === currentUserId;
          const isMemberOwner = member.userId === ownerId || member.role === 'owner';
          const name =
            member.displayName?.trim() || (isMe ? t('me') : t('memberFallback', { index: index + 1 }));

          return (
            <li
              key={member.userId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-3"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white text-lg shadow-sm"
                  style={{ borderColor: member.color }}
                  aria-hidden="true"
                >
                  {member.avatarEmoji || '🧑'}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-slate-900">{name}</span>
                    {isMe ? (
                      <span className="text-[11px] font-semibold text-violet-600">
                        {t('membersYouTag')}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone={ROLE_TONES[member.role]}>
                      {isMemberOwner ? <ShieldCheck className="h-3 w-3" aria-hidden="true" /> : null}
                      {t(ROLE_LABEL_KEYS[member.role])}
                    </Badge>
                    {member.declaredMonthlyIncome > 0 ? (
                      <span className="text-[11px] font-medium tabular-nums text-slate-500">
                        {t('membersIncomeLabel', { amount: formatCurrency(member.declaredMonthlyIncome) })}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              {isOwner && !isMemberOwner ? (
                <div className="flex items-center gap-1.5">
                  {onChangeMemberRole ? (
                    <label className="sr-only" htmlFor={`role-${member.userId}`}>
                      {t('membersRoleAria', { name })}
                    </label>
                  ) : null}
                  {onChangeMemberRole ? (
                    <div className="w-32 shrink-0">
                      <DropdownSelect
                        ariaLabel={t('membersRoleAria', { name })}
                        value={member.role === 'viewer' ? 'viewer' : 'editor'}
                        showEmptyOption={false}
                        disabled={isBusy}
                        onChange={(val) => {
                          const nextRole = val === 'viewer' ? 'viewer' : 'editor';
                          void onChangeMemberRole(member.userId, nextRole);
                        }}
                        options={[
                          { value: 'editor', label: t('roleEditor') },
                          { value: 'viewer', label: t('roleViewer') }
                        ]}
                      />
                    </div>
                  ) : null}

                  {onRemoveMember ? (
                    pendingRemoveUserId === member.userId ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setPendingRemoveUserId(null)}
                          className="inline-flex min-h-11 items-center rounded-xl bg-slate-100 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {isEn ? 'Cancel' : 'Annuler'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          aria-label={t('membersRemoveAria', { name })}
                          onClick={() => {
                            setPendingRemoveUserId(null);
                            void onRemoveMember(member.userId);
                          }}
                          className="inline-flex min-h-11 items-center rounded-xl bg-red-600 px-2.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          {isEn ? 'Confirm' : 'Confirmer'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        aria-label={t('membersRemoveAria', { name })}
                        onClick={() => setPendingRemoveUserId(member.userId)}
                        className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-red-50 px-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
                      >
                        <UserMinus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('membersRemoveButton')}</span>
                      </button>
                    )
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {isOwner && onRegenerateInvite ? (
        <Button
          type="button"
          variant="secondary"
          fullWidth
          disabled={isBusy}
          onClick={() => void onRegenerateInvite()}
        >
          <RefreshCw className={`h-4 w-4 ${isBusy ? 'animate-spin' : ''}`} aria-hidden="true" />
          {inviteCode ? t('membersRegenerateCode') : t('membersGenerateInviteLink')}
        </Button>
      ) : null}

      {!isOwner && currentMember && currentUserId && onRemoveMember ? (
        isConfirmingLeave ? (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              fullWidth
              disabled={isBusy}
              onClick={() => setIsConfirmingLeave(false)}
            >
              {isEn ? 'Cancel' : 'Annuler'}
            </Button>
            <Button
              type="button"
              variant="danger"
              fullWidth
              disabled={isBusy}
              onClick={() => {
                setIsConfirmingLeave(false);
                void onRemoveMember(currentUserId);
              }}
            >
              {isEn ? 'Confirm leave' : 'Confirmer le départ'}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="danger"
            fullWidth
            disabled={isBusy}
            onClick={() => setIsConfirmingLeave(true)}
          >
            <UserMinus className="h-4 w-4" aria-hidden="true" />
            {t('membersLeaveSpace')}
          </Button>
        )
      ) : null}
    </section>
  );
}
