// Pattern: State Machine
// Purpose: Controls the flow of checkout steps, preventing invalid transitions.

export const STEPS = {
  CART: 'CART',
  SHIPPING: 'SHIPPING',
  PAYMENT: 'PAYMENT',
  REVIEW: 'REVIEW',
  CONFIRMATION: 'CONFIRMATION'
};

const stateMachine = {
  initial: STEPS.CART,
  states: {
    [STEPS.CART]: {
      on: {
        NEXT: STEPS.SHIPPING
      }
    },
    [STEPS.SHIPPING]: {
      on: {
        NEXT: STEPS.PAYMENT,
        BACK: STEPS.CART
      }
    },
    [STEPS.PAYMENT]: {
      on: {
        NEXT: STEPS.REVIEW,
        BACK: STEPS.SHIPPING
      }
    },
    [STEPS.REVIEW]: {
      on: {
        NEXT: STEPS.CONFIRMATION,
        BACK: STEPS.PAYMENT
      }
    },
    [STEPS.CONFIRMATION]: {
      on: {
        // End state, no NEXT
        RESET: STEPS.CART
      }
    }
  }
};

export const checkoutReducer = (state, action) => {
  const currentStateNode = stateMachine.states[state];
  
  if (!currentStateNode) {
    return state;
  }

  const nextState = currentStateNode.on[action.type];
  
  if (nextState) {
    return nextState;
  }

  // Invalid transition, remain in current state
  return state;
};
