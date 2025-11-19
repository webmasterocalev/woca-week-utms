import React from 'react';
import { Mail, MessageCircle, Tv, User, ShoppingBag, MessageSquare } from 'lucide-react';
import { CampaignPhase } from './types';

export const PHASE_DATA: CampaignPhase[] = [
  {
    id: 'phase-1',
    title: 'Fase 1: Período Oficial',
    dateRange: '24 a 30/11',
    description: 'Lançamento oficial da Black Friday Woca Week. Foco em conversão imediata.',
    themeColor: 'amber',
    data: [
      {
        channel: 'E-mail',
        source: 'brevo',
        medium: 'email',
        campaign: 'nome_da_campanha',
        content: 'nome_do_cta',
        isShortened: false,
        icon: <Mail className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Novidades)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_(data)',
        content: 'grupo-novidades-ofertas',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Woca Week)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_(data)',
        content: 'grupo-woca-week',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Woca - 4)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_(data)',
        content: 'grupo-woca-week-4',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'Pop-up',
        source: 'crm',
        medium: 'popup',
        campaign: 'venda_woca_week_(data)',
        content: 'botao_(nome_do_botao)',
        isShortened: false,
        icon: <ShoppingBag className="w-4 h-4" />
      },
      {
        channel: 'Live (Chat)',
        source: 'youtube',
        medium: 'video',
        campaign: 'venda_woca_week_2711',
        content: 'chat-live',
        isShortened: true,
        icon: <Tv className="w-4 h-4" />
      },
      {
        channel: 'Comercial',
        source: 'comercial',
        medium: 'felipe',
        campaign: 'woca_week',
        content: '-',
        isShortened: true,
        icon: <User className="w-4 h-4" />
      },
    ]
  },
  {
    id: 'phase-2',
    title: 'Fase 2: Semana Bônus',
    dateRange: '01 a 07/12',
    description: 'Prorrogação estratégica (urgência). Divulgado apenas após o fim da Fase 1.',
    themeColor: 'orange',
    data: [
      {
        channel: 'E-mail',
        source: 'brevo',
        medium: 'email',
        campaign: 'nome_da_campanha',
        content: 'nome_do_cta',
        isShortened: false,
        icon: <Mail className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Novidades)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_extra(data)',
        content: 'grupo-novidades-ofertas',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Woca Week)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_extra(data)',
        content: 'grupo-woca-week',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'WhatsApp (Grupo Woca - 4)',
        source: 'whatsapp',
        medium: 'group',
        campaign: 'venda_woca_week_extra(data)',
        content: 'grupo-woca-week-4',
        isShortened: true,
        icon: <MessageCircle className="w-4 h-4" />
      },
      {
        channel: 'Comercial',
        source: 'comercial',
        medium: 'felipe',
        campaign: 'woca_week_extra',
        content: '-',
        isShortened: true,
        icon: <User className="w-4 h-4" />
      },
    ]
  }
];