                isOpen={isCreateMapOpen}
                onClose={() => setIsCreateMapOpen(false)}
                onCreateMap={(name, description, color) => {
                    onCreateNewMap();
                }}
            />
        </div>
    );
};
