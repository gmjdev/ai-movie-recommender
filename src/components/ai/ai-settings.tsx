"use client";

import { Avatar, Select, SelectItem } from "@heroui/react";

export const AiModelSettings = () => {
  return (
    <div>
      <Select className="max-w-xs" label="Select LLM">
        <SelectItem
          key="gemini"
          startContent={
            <Avatar
              alt="gemini"
              className="w-6 h-6"
              src="https://flagcdn.com/ar.svg"
            />
          }
        >
          Gemini
        </SelectItem>
      </Select>
    </div>
  );
};
