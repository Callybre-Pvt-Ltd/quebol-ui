import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { AddonRows } from '@/components/menu/addon-rows'
import type { DishForm } from '@/utils/menu/dish-form'
import { cleanWhole } from '@/utils/menu/price'

import { groupEdits, ruleOf } from './helper'
import { ErrorText, Group, GroupHead, Limits, Loose, LooseTitle, Rule, Wrap } from './styled'

export interface DishAddonsProps {
  groups: DishForm['groups']
  addons: DishForm['addons']
  errorFor: (path: string) => string | undefined
  onGroups: (groups: DishForm['groups']) => void
  onAddons: (addons: DishForm['addons']) => void
}

/** Extras for one dish: groups a guest must choose from, and ones that stand alone. */
export function DishAddons({ groups, addons, errorFor, onGroups, onAddons }: DishAddonsProps) {
  const { t } = useTranslation('menuManager')
  const edits = groupEdits(groups, onGroups)

  return (
    <Wrap>
      {groups.map((group) => {
        const rule = ruleOf(group)
        const problem = errorFor(`${group.key}.addons`)
        return (
          <Group key={group.key} aria-label={group.name || t('addon.groupName')}>
            <GroupHead>
              <TextField
                label={t('addon.groupName')}
                placeholder={t('addon.groupPlaceholder')}
                value={group.name}
                error={errorFor(`${group.key}.name`)}
                onChange={(event) => edits.patch(group.key, { name: event.target.value })}
              />
              <Limits>
                <TextField
                  label={t('addon.min')}
                  inputMode="numeric"
                  value={group.minSelect}
                  error={errorFor(`${group.key}.min`)}
                  onChange={(event) =>
                    edits.patch(group.key, { minSelect: cleanWhole(event.target.value) })
                  }
                />
                <TextField
                  label={t('addon.max')}
                  placeholder={t('addon.noLimit')}
                  inputMode="numeric"
                  value={group.maxSelect}
                  error={errorFor(`${group.key}.max`)}
                  onChange={(event) =>
                    edits.patch(group.key, { maxSelect: cleanWhole(event.target.value) })
                  }
                />
              </Limits>
            </GroupHead>
            <Rule>{t(`addon.rule.${rule.key}`, { min: rule.min, max: rule.max })}</Rule>
            <AddonRows
              rows={group.addons}
              errorFor={errorFor}
              onChange={(rows) => edits.patch(group.key, { addons: rows })}
            />
            {problem && <ErrorText role="alert" data-problem>{problem}</ErrorText>}
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => edits.remove(group.key)}
            >
              {t('addon.removeGroup')}
            </Button>
          </Group>
        )
      })}
      <Loose>
        {groups.length > 0 && <LooseTitle>{t('addon.ungrouped')}</LooseTitle>}
        <AddonRows rows={addons} errorFor={errorFor} onChange={onAddons} />
      </Loose>
      <Button
        type="button"
        size="sm"
        variant="outline"
        leftIcon={<Plus aria-hidden />}
        onClick={edits.add}
      >
        {t('addon.addGroup')}
      </Button>
    </Wrap>
  )
}
