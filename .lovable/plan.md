# Guest points line on product pages: small phone tidy-up

The guest check passed in Arabic and English on phone, tablet and desktop. Guests see "Earn 11 points with this purchase" and a working "Sign in as a member to earn" link. No balance shows for guests, nothing overflows the screen and there are no errors.

## Optional polish
- On phone, the earn text and the sign-in link sit side by side and both wrap onto two lines. Put the link on its own line below the earn text, so each reads in one line.

## Technical details
- src/components/shop/PointsBalance.tsx: wrap the inline earn row as `flex flex-wrap`, with the link on its own line (`basis-full ps-5.5`) for non-members.
- Re-run /tmp/browser/guest/t.py at all 3 widths in both languages.
