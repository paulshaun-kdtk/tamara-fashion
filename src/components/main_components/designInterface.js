"use client";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Tooltip, Card, Spinner } from "flowbite-react";
import { Designs } from "./designsList";
import { SearchInput } from "../sub_components/SearchInput";
import { FilterComponent } from "../sub_components/Filters";
import { InformationList } from "../sub_components/InformationList";
import { MdFilterAlt, MdFilterAltOff } from "react-icons/md";
import { getDesignsThunk } from "../../redux/designs/designsSlice";

// end imports

export function ClothingDesigner() {
  const dispatch = useDispatch();
  const { items: designs, loading, error } = useSelector((state) => state.designs);
  const [orderedItem, setOrderedItem] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(getDesignsThunk());
  }, [dispatch]);

  const informationContent = [
    {
      name: "How to order?",
      data: [
        "Scroll through items to see which item you like, you can filter and sort them to quickly find your perfect pick",
        "you can import your own custom design which our team will receive and build according to your specifications",
        "you can also share your designs with friends and family to get more inspiration",
        "click on ther order button and confirm your order to purchase",
        "additionally you can presave an item you like by clicking the add to wishlist button, to purchase it later",
        "you can contact our team if you face any trouble along the way",
        "+263 773 270 686, support@zw_merch.com",
      ],
    },
  ];

  return (
    <div className="w-full">
      <div className="flex w-full items-start justify-start gap-5">
        <SearchInput />
        <Button
          color="gray"
          className="rounded-md"
          onClick={() => setShowFilters(!showFilters)}
        >
          {!showFilters && <MdFilterAlt size={18} />}
          {showFilters && <MdFilterAltOff size={18} />}
          Filters
        </Button>
        {showFilters && <FilterComponent />}
      </div>

      <div className="mt-5 flex w-full items-start justify-start gap-5">
        <div className="w-3/4">
          {loading && (
            <div className="flex items-center justify-center py-20">
              <Spinner size="xl" />
              <span className="ml-3 text-gray-500 dark:text-gray-400">Loading designs...</span>
            </div>
          )}
          {error && (
            <div className="rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900 dark:text-red-300">
              Failed to load designs: {error}
            </div>
          )}
          <div className="flex w-full flex-wrap items-center justify-start gap-5">
            {!loading &&
              designs.map((design) => (
                <Designs
                  key={design.$id}
                  item_name={design.item_name}
                  item_images={design.images || []}
                  item_price_base_currency={design.item_price_base_currency}
                  item_price_converted_currency={design.item_price_converted_currency}
                  item_category={design.item_category}
                />
              ))}
          </div>
        </div>
        <div className="w-1/4">
          {!orderedItem && <InformationList information={informationContent} />}
          {orderedItem && (
            <Card
              className="max-w-sm shadow-sm shadow-blue-500 dark:shadow-emerald-500"
              renderImage={() => (
                <Tooltip content="view design">
                  <a href="/home">
                    {" "}
                    <img
                      width={500}
                      height={500}
                      src="/images/inspirations3.jpg"
                      alt="inspiration 3"
                    />{" "}
                  </a>
                </Tooltip>
              )}
            >
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                RE23401230
              </h5>
              <p className="font-normal text-gray-700 dark:text-gray-400">
                {" "}
                <span className="text-green-300">First Creation</span> Has been
                received by our team, and is looking amazing!
              </p>
              <p className="font-normal text-gray-700 dark:text-gray-400">
                {" "}
                <span className="text-green-300">+263 773 270 686 </span> Is the
                number to call about any inquires or concerns concerning your
                order. They must have reached out to you by now!
              </p>
              <p className="font-normal text-gray-700 dark:text-gray-400">
                {" "}
                Your order will be ready for collection or delivery in
                approximately <span className="text-green-300">3</span> days.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
