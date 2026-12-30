import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'

import { useConnectForm } from './helper'
import { Actions, ErrorText, Form, Hint } from './styled'

/** The three facts Cashfree needs to open an account. The rest happens there. */
export function ConnectForm({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation('payments')
  const connect = useConnectForm(restaurantId)

  return (
    <Form>
      <TextField
        label={t('connect.name')}
        autoComplete="organization"
        value={connect.form.name}
        error={connect.nameError}
        onChange={(event) => connect.setField('name', event.target.value)}
      />
      <TextField
        label={t('connect.phone')}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder={t('connect.phonePlaceholder')}
        value={connect.form.phone}
        error={connect.phoneError}
        onChange={(event) => connect.setField('phone', event.target.value)}
      />
      <TextField
        label={t('connect.email')}
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        value={connect.form.email}
        error={connect.emailError}
        onChange={(event) => connect.setField('email', event.target.value)}
      />
      <Hint>{t('connect.emailHint')}</Hint>
      {connect.serverError && <ErrorText role="alert">{connect.serverError}</ErrorText>}
      <Actions>
        <Button onClick={connect.submit} loading={connect.submitting}>
          {t('connect.submit')}
        </Button>
      </Actions>
    </Form>
  )
}
