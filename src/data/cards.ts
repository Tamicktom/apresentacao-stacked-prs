export type CardPullRequest = {
  readonly number: number;
  readonly branch: string;
  readonly added: number;
  readonly removed: number;
};

export type TaskCard = {
  readonly id: string;
  readonly title: string;
  readonly blockedBy: string | null;
  readonly pr: CardPullRequest;
};

export type DeliveryCard = {
  readonly id: string;
  readonly title: string;
  readonly blockedBy: string | null;
  readonly tasks: readonly TaskCard[];
};

//* Same six PRs as STACKS in SlideMonolithicProblem.tsx (+1.980 -84 in 28 files)
export const PARENT_CARD = { id: "CHK-100", title: "Checkout completo" } as const;

export const ORDER_CARD: DeliveryCard = {
  id: "CHK-110",
  title: "Criar pedido",
  blockedBy: null,
  tasks: [
    {
      id: "CHK-111",
      title: "DB pedidos",
      blockedBy: null,
      pr: { number: 1, branch: "feat/db", added: 140, removed: 0 },
    },
    {
      id: "CHK-112",
      title: "API pedidos",
      blockedBy: "CHK-111",
      pr: { number: 2, branch: "feat/api", added: 300, removed: 12 },
    },
    {
      id: "CHK-113",
      title: "UI formulário",
      blockedBy: "CHK-112",
      pr: { number: 3, branch: "feat/ui", added: 380, removed: 8 },
    },
  ],
};

export const PAYMENT_CARD: DeliveryCard = {
  id: "CHK-120",
  title: "Entrega e pagamento",
  blockedBy: "CHK-110",
  tasks: [
    {
      id: "CHK-121",
      title: "API frete e cupom",
      blockedBy: null,
      pr: { number: 4, branch: "feat/shipping-api", added: 370, removed: 24 },
    },
    {
      id: "CHK-122",
      title: "UI endereço",
      blockedBy: "CHK-121",
      pr: { number: 5, branch: "feat/address-ui", added: 400, removed: 18 },
    },
    {
      id: "CHK-123",
      title: "UI pagamento",
      blockedBy: "CHK-122",
      pr: { number: 6, branch: "feat/payment-ui", added: 390, removed: 22 },
    },
  ],
};

export const DELIVERY_CARDS: readonly DeliveryCard[] = [ORDER_CARD, PAYMENT_CARD];
