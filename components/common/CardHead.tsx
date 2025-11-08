import { CaretDown } from "../icons/Caret";
import { CirclePlusIcon } from "../icons/Plus";
import { ExportIcon } from "../icons/Export";
import { MagnifyGlass } from "../icons/Search";
import { debounce } from "../../utils";
import moment from "moment";
import { ChangeEvent, ReactNode } from "react";
// import { useSearchParams } from "react-router-dom";
import { Button } from "./Button";
import { Input } from "./Input";
import { MediumText } from "./Text";

type Props = {
  title: string;
  className?: string;
  description?: string;
  onClick?: () => void;
  onExport?: () => void;
  onFilter?: () => void;
  label?: string;
  addon?: ReactNode;
  search?: boolean;
  onSearch?: (searchTerm: string) => void;
};
export const CardHead = ({
  title,
  description,
  label,
  onClick,
  onExport,
  onFilter,
  addon,
  search,
  onSearch,
}: Props) => {
  //   const [, setSearchParams] = useSearchParams();
  const debounceHandleChange = debounce((val: string) => {
    if (onSearch) {
      onSearch(val);
    }
  }, 300);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    debounceHandleChange(e.target.value);
  };

  return (
    <div className="flex flex-col">
      {" "}
      {/* Changed to column layout */}
      {/* Header Row */}
      <div className="flex items-center justify-between text-text-header">
        <div className="">
          <MediumText className="mb-3 text-[32px]! capitalize">
            {title}
          </MediumText>
          {description && (
            <p className="text-sm text-[#3B525E]">{description}</p>
          )}
        </div>
        <div className="flex flex-col items-end gap-3">
          <p className="">{moment(new Date()).format("dddd, DD MMMM YYYY")}</p>
          <div className="flex gap-2">
            {/* Existing action buttons remain here */}
            {search && (
              <div className="max-w-[245px]">
                <Input
                  intent="fill"
                  className="!pl-10"
                  placeholder="Search"
                  onChange={handleSearch}
                  leftIcon={<MagnifyGlass className="size-5" />}
                />
              </div>
            )}
            {onFilter && (
              <Button
                kinds="normal"
                className="flex items-center gap-2 bg-black/5"
                onClick={onFilter}
              >
                Filter by <CaretDown className="size-5" />
              </Button>
            )}
            {onExport && (
              <Button
                kinds="normal"
                className="flex items-center gap-2 bg-black/5"
                onClick={onExport}
              >
                Export <ExportIcon />
              </Button>
            )}
            {label && (
              <Button kinds={"primary"} onClick={onClick}>
                <CirclePlusIcon className="size-6" />
                {label}
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* ✅ Addon content appears below the header */}
      {addon && <div className="mt-8">{addon}</div>}
    </div>
  );
};
