import {Intent} from '../valueObjects/Intent';

function normalize(text: string): string {
  return text.toLowerCase().trim();
}

function intentFromQuestion(question: string): Intent {
  const q = normalize(question);

  if (
    q.includes('accident') ||
    q.includes('car') ||
    q.includes('auto') ||
    q.includes('claim')
  ) {
    return 'claim';
  }
  if (q.includes('deductible')) {
    return 'deductible';
  }
  if (q.includes('travel') || q.includes('luggage') || q.includes('baggage')) {
    return 'travel';
  }
  if (
    q.includes('process') ||
    q.includes('timeline') ||
    q.includes('how long') ||
    q.includes('status')
  ) {
    return 'processing-time';
  }
  if (q.includes('term') || q.includes('whole life') || q.includes('life insurance')) {
    return 'life';
  }
  return 'general';
}

export class GenerateAssistantReply {
  execute(
    question: string,
    previousIntent: Intent | null,
  ): {text: string; intent: Intent} {
    const detectedIntent = intentFromQuestion(question);
    const lowered = normalize(question);
    const followUpKeywords = [
      'what about',
      'and',
      'also',
      'can you explain more',
      'more details',
      'why',
    ];

    const isLikelyFollowUp = followUpKeywords.some(keyword =>
      lowered.includes(keyword),
    );

    const activeIntent =
      detectedIntent === 'general' && isLikelyFollowUp && previousIntent
        ? previousIntent
        : detectedIntent;

    switch (activeIntent) {
      case 'claim':
        return {
          intent: 'claim',
          text:
            'Here is a clear claim flow:\n' +
            '1) Ensure safety first and contact emergency services if required.\n' +
            '2) Collect evidence: photos, third-party details, and incident notes.\n' +
            '3) File your claim through the insurer portal or hotline within your policy deadline.\n' +
            '4) Upload required documents (report, estimate, receipts).\n' +
            '5) Track updates and answer adjuster requests quickly.\n\n' +
            'If you want, I can help you prepare a checklist of exactly which documents to upload.',
        };
      case 'deductible':
        return {
          intent: 'deductible',
          text:
            'A deductible is the amount you pay first before insurance pays the rest.\n' +
            'Step-by-step understanding:\n' +
            '1) Confirm deductible amount in your policy schedule.\n' +
            '2) Compare it with expected claim sizes.\n' +
            '3) Check whether it applies per claim or annually.\n' +
            '4) Verify exceptions where deductible may be waived.\n\n' +
            'Share your deductible value and I can show a simple payout example.',
        };
      case 'travel':
        return {
          intent: 'travel',
          text:
            'Lost luggage is often covered in travel insurance, but terms vary.\n' +
            'Recommended steps:\n' +
            '1) Report loss to airline immediately and get a written report.\n' +
            '2) Keep boarding pass, baggage tags, and purchase receipts.\n' +
            '3) Review policy limits, exclusions, and waiting periods.\n' +
            '4) Submit claim with item list and proof documents.\n\n' +
            'I can help you check which supporting documents are usually mandatory.',
        };
      case 'processing-time':
        return {
          intent: 'processing-time',
          text:
            'Claim processing time depends on complexity.\n' +
            'Typical guidance:\n' +
            '1) Simple claims: usually a few business days.\n' +
            '2) Claims needing investigation: longer due to verification.\n' +
            '3) Missing documents cause most delays.\n' +
            '4) Keep communication active for faster closure.\n\n' +
            'I can suggest ways to reduce turnaround time for your specific claim type.',
        };
      case 'life':
        return {
          intent: 'life',
          text:
            'Term and whole life serve different goals.\n' +
            'How to compare:\n' +
            '1) Coverage period: term is fixed, whole life is lifelong.\n' +
            '2) Cost: term is usually cheaper initially.\n' +
            '3) Savings: whole life builds cash value.\n' +
            '4) Best fit: term for temporary needs, whole life for long-term planning.\n\n' +
            'Tell me your budget and protection goal, and I can recommend a decision framework.',
        };
      default:
        return {
          intent: 'general',
          text:
            'I can help with claims, policy terms, travel coverage, processing timelines, and life insurance comparisons.\n' +
            'Try asking a specific scenario, and I will walk you through it step by step.',
        };
    }
  }
}
