export interface OpcaoCheckbox {
  id: string;
  descricao: string;
  selecionado?: boolean;
  kcal?: number;
  macros?: string; // ex: "10P · 5C · 2G"
}

export interface OpcaoRadio {
  id: string;
  descricao: string;
  subdescricao?: string;
}

export interface BotaoAcao {
  id: string;
  label: string;
  acao: string;
}

export interface InterfaceCard {
  tipo_card: 'selecao_alimentos' | 'coleta_dado' | 'substituicao' | 'alerta_protocolo';
  mensagem_ia: string;
  opcoes_checkbox?: OpcaoCheckbox[];
  opcoes_radio?: OpcaoRadio[];
  botoes_acao?: BotaoAcao[];
  meta?: { refeicao: string; dia: number };
  campo?: string;
  alimento_rejeitado?: string;
  protocolo_ativado?: string;
  itens_info?: string[];
  tag_dia?: string;
}

export interface CardCoachProps {
  card: InterfaceCard;
  travado: boolean;
  onConfirmar: (payload: any) => void;
  onOpenCatalog?: (callback: (items: any[]) => void) => void;
}
