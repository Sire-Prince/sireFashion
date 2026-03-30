'use client';

import { Menu as MenuType } from '@/lib/shopify-mock/types';
import Link from 'next/link';
import SubMenu from './SubMenu';

const Menu = ({ menu }: { menu: MenuType[] }) => {
  return (
    <>
      {menu?.length ? (
        <ul className="hidden h-full gap-[16px] text-base font-medium text-veryDarkPurple md:flex md:items-center lg:gap-[24px] lg:text-[18px] xl:gap-[48px]">
          {menu.map((item: MenuType) => (
            <li key={item.title} className="h-full">
              {/* ✅ Only render Link if path exists, otherwise fallback to "#" */}
              <Link
                href={item.path ?? '#'}
                className="header-link flex items-center justify-center transition-all duration-300 will-change-transform"
              >
                {item.title}
              </Link>

              {/* ✅ Optional chaining to prevent crashes */}
              {item.items?.length > 0 && (
                <SubMenu
                  items={item.items.map((subItem) => ({
                    ...subItem,
                    path: subItem.path ?? '#' // fallback for subItems
                  }))}
                  parent={item.title}
                />
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
};

export default Menu;
