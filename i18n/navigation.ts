import {createNavigation} from 'next-intl/navigation';
import {routing} from './routing';

export const {
  Link,        // locale-aware <Link>
  redirect,    // locale-aware redirect
  usePathname,
  useRouter,
  getPathname
} = createNavigation(routing);
